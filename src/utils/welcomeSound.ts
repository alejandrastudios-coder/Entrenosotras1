/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type WelcomeSoundTheme =
  | 'breeze'
  | 'ocean'
  | 'sweet-chime'
  | 'creative-atelier'
  | 'sunrise';

export interface WelcomeExperienceOptions {
  entrepreneurId: string;
  spokenText: string;
  theme?: WelcomeSoundTheme;
  onVoiceEnded?: () => void;
}

export const COMMUNITY_WELCOME_TEXT =
  '¡Bienvenidos a Entre Nosotras! Qué alegría recibirte en nuestra comunidad.';

let sharedAudioCtx: AudioContext | null = null;
const rawVoiceBytesCache = new Map<string, ArrayBuffer>();
const decodedVoiceBufferCache = new Map<string, { buffer: AudioBuffer; startOffset: number }>();
const pendingVoiceFetches = new Map<string, Promise<ArrayBuffer | null>>();
const pendingUtterances: SpeechSynthesisUtterance[] = [];
let ttsServerUnavailable = false;
let siteWelcomeInitiated = false;
let siteWelcomeCancelled = false;
let stopSiteWelcomeFn: (() => void) | null = null;
let removeSiteGestureListeners: (() => void) | null = null;

export function formatWelcomeSpokenText(title: string, quote: string): string {
  const normalizeSpokenAcronym = (str: string) =>
    str
      .replace(/\s*·\s*/g, ', ')
      .replace(/\bR\.I\.S\.E\.?/gi, 'Rise')
      .trim();

  const cleanTitle = normalizeSpokenAcronym(title).replace(/\.+$/, '').trim();
  const cleanQuote = normalizeSpokenAcronym(quote);
  if (!cleanQuote) return cleanTitle;
  return `${cleanTitle}. ${cleanQuote}`;
}

function getVoiceCacheKey(entrepreneurId: string, spokenText: string): string {
  const cleanText = spokenText.replace(/\s*·\s*/g, ', ').trim();
  return `${entrepreneurId}:${cleanText}`;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

/**
 * Stops any ongoing or queued community-level welcome audio so entrepreneur-specific audio
 * can take over without overlapping voices.
 */
export function stopSiteWelcomeAudio(): void {
  siteWelcomeCancelled = true;
  if (removeSiteGestureListeners) {
    removeSiteGestureListeners();
    removeSiteGestureListeners = null;
  }
  if (stopSiteWelcomeFn) {
    stopSiteWelcomeFn();
    stopSiteWelcomeFn = null;
  }
}

/**
 * Call synchronously inside user click handlers so iOS/Chrome/Safari unlock audio cleanly
 * and preload available browser speechSynthesis voices.
 */
export function unlockWelcomeAudio(): void {
  stopSiteWelcomeAudio();
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  } catch {
    // Audio playback is optional and gracefully ignored when unsupported
  }
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Finds the first audible sample in a TTS WAV buffer so voice starts immediately without
 * leading encoder silence delaying it behind the ambient soundscape.
 */
function findSpeechStartOffset(buffer: AudioBuffer): number {
  const channel = buffer.getChannelData(0);
  const sampleRate = buffer.sampleRate;
  const threshold = 0.008;
  const maxInspect = Math.min(channel.length, Math.floor(sampleRate * 0.8));

  for (let i = 0; i < maxInspect; i++) {
    if (Math.abs(channel[i]) > threshold) {
      // Leave a tiny 12ms breath before the very first consonant
      return Math.max(0, i / sampleRate - 0.012);
    }
  }
  return 0;
}

const TTS_COOLDOWN_KEY = 'entre_nosotras_tts_cooldown_until';
const TTS_BROWSER_CACHE = 'entre-nosotras-tts-v1';

function isServerTtsInCooldown(): boolean {
  if (ttsServerUnavailable) return true;
  try {
    const raw = sessionStorage.getItem(TTS_COOLDOWN_KEY);
    if (raw && Date.now() < Number(raw)) {
      ttsServerUnavailable = true;
      return true;
    }
  } catch {
    // ignore storage access issues
  }
  return false;
}

function markServerTtsCooldown(durationMs = 30 * 60 * 1000): void {
  ttsServerUnavailable = true;
  try {
    sessionStorage.setItem(TTS_COOLDOWN_KEY, String(Date.now() + durationMs));
  } catch {
    // ignore storage access issues
  }
}

async function readBrowserCachedWav(cacheKey: string): Promise<ArrayBuffer | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    const cache = await window.caches.open(TTS_BROWSER_CACHE);
    const reqUrl = `/__tts-cache__/${encodeURIComponent(cacheKey)}`;
    const match = await cache.match(reqUrl);
    if (match) {
      return await match.arrayBuffer();
    }
  } catch {
    // ignore Cache API errors
  }
  return null;
}

async function writeBrowserCachedWav(cacheKey: string, bytes: ArrayBuffer): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(TTS_BROWSER_CACHE);
    const reqUrl = `/__tts-cache__/${encodeURIComponent(cacheKey)}`;
    await cache.put(
      reqUrl,
      new Response(bytes.slice(0), { headers: { 'Content-Type': 'audio/wav' } })
    );
  } catch {
    // ignore Cache API errors
  }
}

async function fetchWelcomeVoiceBytes(
  entrepreneurId: string,
  spokenText: string,
  timeoutMs = 7000
): Promise<ArrayBuffer | null> {
  if (typeof window === 'undefined') return null;

  const cleanText = spokenText.replace(/\s*·\s*/g, ', ').trim();
  const cacheKey = getVoiceCacheKey(entrepreneurId, cleanText);

  const cached = rawVoiceBytesCache.get(cacheKey);
  if (cached) return cached;

  const browserCached = await readBrowserCachedWav(cacheKey);
  if (browserCached) {
    rawVoiceBytesCache.set(cacheKey, browserCached);
    return browserCached;
  }

  if (isServerTtsInCooldown()) return null;

  const existing = pendingVoiceFetches.get(cacheKey);
  if (existing) return existing;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  const promise = (async () => {
    try {
      const response = await fetch('/api/welcome-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entrepreneurId, text: cleanText }),
        signal: controller.signal,
      });

      if (response.status === 429 || response.status === 503) {
        markServerTtsCooldown(response.status === 429 ? 60 * 60 * 1000 : 15 * 60 * 1000);
        return null;
      }
      if (!response.ok) return null;

      const data: { audioBase64?: string } = await response.json();
      if (!data.audioBase64) return null;

      const bytes = base64ToArrayBuffer(data.audioBase64);
      rawVoiceBytesCache.set(cacheKey, bytes);
      void writeBrowserCachedWav(cacheKey, bytes);
      return bytes;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timer);
      pendingVoiceFetches.delete(cacheKey);
    }
  })();

  pendingVoiceFetches.set(cacheKey, promise);
  return promise;
}

/**
 * Only warms local browser/memory cache without burning remote TTS free-tier quota.
 */
export function prewarmWelcomeVoice(_entrepreneurId: string, _spokenText: string): void {
  // Intentionally no-op for remote calls to preserve daily Gemini TTS quota
}

export function prewarmWelcomeVoices(_items: Array<{ id: string; spokenText: string }>): void {
  // Intentionally no-op for remote calls to preserve daily Gemini TTS quota
}

function playSoftTone(
  ctx: AudioContext,
  destination: AudioNode,
  freq: number,
  startOffset: number,
  duration: number,
  peakGain: number,
  type: OscillatorType = 'sine',
  activeSources?: AudioScheduledSourceNode[]
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(freq * 3.5, 3200), now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + Math.min(0.14, duration * 0.22));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);

  osc.start(now);
  osc.stop(now + duration + 0.05);
  if (activeSources) {
    activeSources.push(osc);
  }
}

function startAmbientSoundscape(theme: WelcomeSoundTheme = 'breeze'): () => void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return () => {};
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.75, now + 0.14);
    masterGain.connect(ctx.destination);

    const activeSources: AudioScheduledSourceNode[] = [];

    if (theme === 'ocean') {
      // Spa singing-bowl harmonic shimmer
      playSoftTone(ctx, masterGain, 432.0, 0.04, 3.2, 0.06, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 648.0, 0.24, 2.8, 0.036, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 864.0, 0.48, 2.4, 0.024, 'sine', activeSources);
    } else if (theme === 'breeze') {
      // Delicate crystal chime triad
      playSoftTone(ctx, masterGain, 523.25, 0.04, 2.3, 0.058, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 659.25, 0.22, 2.3, 0.048, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 783.99, 0.42, 2.4, 0.042, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 987.77, 0.62, 2.2, 0.03, 'sine', activeSources);
    } else if (theme === 'sweet-chime') {
      // Warm celesta arpeggio
      playSoftTone(ctx, masterGain, 392.0, 0.04, 2.0, 0.068, 'triangle', activeSources);
      playSoftTone(ctx, masterGain, 493.88, 0.2, 2.0, 0.06, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 587.33, 0.36, 2.1, 0.055, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 783.99, 0.56, 2.2, 0.046, 'sine', activeSources);
    } else if (theme === 'creative-atelier') {
      // Bright kalimba / marimba creative triad
      playSoftTone(ctx, masterGain, 440.0, 0.04, 1.6, 0.072, 'triangle', activeSources);
      playSoftTone(ctx, masterGain, 554.37, 0.18, 1.6, 0.064, 'triangle', activeSources);
      playSoftTone(ctx, masterGain, 659.25, 0.32, 1.8, 0.06, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 880.0, 0.48, 1.9, 0.046, 'sine', activeSources);
    } else {
      // 'sunrise': Inspiring warm harmonic chord
      playSoftTone(ctx, masterGain, 261.63, 0.04, 3.0, 0.06, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 329.63, 0.2, 2.9, 0.054, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 392.0, 0.36, 2.8, 0.05, 'sine', activeSources);
      playSoftTone(ctx, masterGain, 587.33, 0.56, 2.6, 0.042, 'sine', activeSources);
    }

    let stopped = false;
    return () => {
      if (stopped) return;
      stopped = true;
      try {
        const stopAt = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(stopAt);
        masterGain.gain.setValueAtTime(masterGain.gain.value, stopAt);
        masterGain.gain.linearRampToValueAtTime(0.0001, stopAt + 0.35);
        window.setTimeout(() => {
          activeSources.forEach((src) => {
            try {
              src.stop();
            } catch {
              // ignore already stopped
            }
          });
          try {
            masterGain.disconnect();
          } catch {
            // ignore disconnect errors
          }
        }, 380);
      } catch {
        // ignore cleanup errors
      }
    };
  } catch {
    return () => {};
  }
}

function selectWarmSpanishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const spanishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (spanishVoices.length === 0) return null;

  const preferredFemaleHints = [
    'paulina',
    'monica',
    'mónica',
    'sabina',
    'helena',
    'luciana',
    'laura',
    'paloma',
    'maria',
    'maría',
    'sofia',
    'sofía',
    'valeria',
    'carmen',
    'camila',
    'elena',
    'google us español',
    'google español de estados unidos',
    'google español',
    'natural',
  ];

  for (const hint of preferredFemaleHints) {
    const match = spanishVoices.find((v) => v.name.toLowerCase().includes(hint));
    if (match) return match;
  }

  return spanishVoices[0];
}

function speakWithBrowserFallback(text: string, onDone: () => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    globalThis.setTimeout(onDone, 2800);
    return () => {};
  }

  let cancelled = false;
  // Pronounce "Rise" in English naturally inside Spanish browser voices ("Ráis")
  const spanishPhoneticText = text
    .replace(/\bR\.I\.S\.E\.?/gi, 'Ráis')
    .replace(/\bRise\b/gi, 'Ráis');

  const triggerSpeech = () => {
    if (cancelled) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(spanishPhoneticText);
      const voices = window.speechSynthesis.getVoices();
      const chosenVoice = selectWarmSpanishVoice(voices);

      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else {
        utterance.lang = 'es-US';
      }

      utterance.rate = 0.98;
      utterance.pitch = 1.1;
      utterance.volume = 1.0;

      const finish = () => {
        const idx = pendingUtterances.indexOf(utterance);
        if (idx !== -1) pendingUtterances.splice(idx, 1);
        if (!cancelled) onDone();
      };

      utterance.onend = finish;
      utterance.onerror = finish;
      pendingUtterances.push(utterance);
      window.speechSynthesis.speak(utterance);
    } catch {
      if (!cancelled) onDone();
    }
  };

  const existingVoices = window.speechSynthesis.getVoices();
  if (existingVoices.length > 0) {
    triggerSpeech();
  } else {
    let handled = false;
    const handleVoicesChanged = () => {
      if (handled) return;
      handled = true;
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      triggerSpeech();
    };
    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
    window.setTimeout(() => {
      if (!handled) {
        handled = true;
        window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
        triggerSpeech();
      }
    }, 180);
  }

  return () => {
    cancelled = true;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore cancellation error
    }
  };
}

/**
 * Plays both the bespoke natural ambient soundscape AND the warm, cheerful, motivating spoken
 * greeting immediately at t=0 (using pre-warmed audio cache whenever available). Once the voice
 * naturally finishes speaking, the ambient bed gently fades out and `onVoiceEnded` fires.
 */
export function playEntrepreneurWelcomeExperience({
  entrepreneurId,
  spokenText,
  theme = 'breeze',
  onVoiceEnded,
}: WelcomeExperienceOptions): () => void {
  let stopped = false;
  let completed = false;
  let activeVoiceSource: AudioBufferSourceNode | null = null;
  let activeVoiceGain: GainNode | null = null;
  let stopFallbackSpeech: (() => void) | null = null;

  const stopAmbient = startAmbientSoundscape(theme);

  const notifyVoiceEnded = () => {
    if (completed || stopped) return;
    completed = true;
    // Fade ambient sound gently once the voice finishes speaking
    stopAmbient();
    if (onVoiceEnded) onVoiceEnded();
  };

  const cleanSpokenText = spokenText.replace(/\s*·\s*/g, ', ').trim();
  const cacheKey = getVoiceCacheKey(entrepreneurId, cleanSpokenText);

  const playAudioBuffer = (ctx: AudioContext, buffer: AudioBuffer, startOffset: number) => {
    if (stopped) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(1.0, now + 0.02);
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.onended = () => {
      notifyVoiceEnded();
    };
    activeVoiceSource = source;
    activeVoiceGain = gain;
    // Start immediately at t=0 right alongside ambient soundscape, skipping leading silence
    source.start(now, startOffset);
  };

  const startVoice = async () => {
    const ctx = getAudioContext();

    // 1. Instant synchronous playback if decoded AudioBuffer is already in memory
    const cachedDecoded = decodedVoiceBufferCache.get(cacheKey);
    if (cachedDecoded && ctx) {
      playAudioBuffer(ctx, cachedDecoded.buffer, cachedDecoded.startOffset);
      return;
    }

    // 2. Check memory/browser Cache Storage first; only call server when not in 429 cooldown
    const bytes = await fetchWelcomeVoiceBytes(entrepreneurId, cleanSpokenText, 2600);

    if (stopped) return;

    if (bytes && ctx) {
      try {
        const audioBuffer = await ctx.decodeAudioData(bytes.slice(0));
        if (stopped) return;
        const startOffset = findSpeechStartOffset(audioBuffer);
        decodedVoiceBufferCache.set(cacheKey, { buffer: audioBuffer, startOffset });
        playAudioBuffer(ctx, audioBuffer, startOffset);
        return;
      } catch {
        // Fall through to browser speech synthesis
      }
    }

    if (!stopped) {
      stopFallbackSpeech = speakWithBrowserFallback(cleanSpokenText, notifyVoiceEnded);
    }
  };

  void startVoice();

  return () => {
    if (stopped) return;
    stopped = true;

    if (stopFallbackSpeech) {
      stopFallbackSpeech();
      stopFallbackSpeech = null;
    }

    if (activeVoiceSource) {
      try {
        activeVoiceSource.onended = null;
        if (activeVoiceGain && sharedAudioCtx) {
          const t = sharedAudioCtx.currentTime;
          activeVoiceGain.gain.cancelScheduledValues(t);
          activeVoiceGain.gain.setValueAtTime(activeVoiceGain.gain.value, t);
          activeVoiceGain.gain.linearRampToValueAtTime(0.0001, t + 0.15);
        }
        window.setTimeout(() => {
          try {
            activeVoiceSource?.stop();
          } catch {
            // ignore already stopped
          }
        }, 160);
      } catch {
        // ignore stop error
      }
    }

    stopAmbient();
  };
}

/**
 * Plays a brief, invisible-UI community welcome voice + gentle background breeze on site entry.
 * Attempts immediate autoplay when permitted by the browser; if blocked by autoplay policy,
 * silently pre-buffers the audio and begins on the very first user gesture anywhere on the page
 * (unless the user clicked straight into an entrepreneur card, which takes priority).
 */
export function startSiteWelcomeAudio(spokenText = COMMUNITY_WELCOME_TEXT): void {
  if (typeof window === 'undefined' || siteWelcomeInitiated) return;
  siteWelcomeInitiated = true;
  siteWelcomeCancelled = false;

  // Start pre-fetching community audio immediately
  void fetchWelcomeVoiceBytes('community-home', spokenText, 7000);

  let started = false;
  const launchGreeting = () => {
    if (started || siteWelcomeCancelled) return;
    started = true;
    if (removeSiteGestureListeners) {
      removeSiteGestureListeners();
      removeSiteGestureListeners = null;
    }
    stopSiteWelcomeFn = playEntrepreneurWelcomeExperience({
      entrepreneurId: 'community-home',
      spokenText,
      theme: 'breeze',
      onVoiceEnded: () => {
        stopSiteWelcomeFn = null;
      },
    });
  };

  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state === 'running') {
      launchGreeting();
      return;
    }
    void ctx.resume().then(() => {
      if (ctx.state === 'running') {
        launchGreeting();
      }
    }).catch(() => {});
  }

  // Fallback for browsers that suspend AudioContext until first interaction (no visual overlay)
  const handleFirstGesture = (event: Event) => {
    if (started || siteWelcomeCancelled) return;
    const target = event.target;
    // Yield cleanly if user clicked directly onto an entrepreneur card
    if (target instanceof Element && target.closest('[id^="card-"]')) {
      stopSiteWelcomeAudio();
      return;
    }
    try {
      const activeCtx = getAudioContext();
      if (activeCtx && activeCtx.state === 'suspended') {
        void activeCtx.resume();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
      }
    } catch {
      // ignore resume errors
    }
    launchGreeting();
  };

  const opts: AddEventListenerOptions = { capture: true, passive: true };
  window.addEventListener('pointerdown', handleFirstGesture, opts);
  window.addEventListener('touchstart', handleFirstGesture, opts);
  window.addEventListener('keydown', handleFirstGesture, opts);

  removeSiteGestureListeners = () => {
    window.removeEventListener('pointerdown', handleFirstGesture, opts);
    window.removeEventListener('touchstart', handleFirstGesture, opts);
    window.removeEventListener('keydown', handleFirstGesture, opts);
  };
}
