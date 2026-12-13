/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  X, MapPin, Instagram, Mail, Phone, ExternalLink,
  ShoppingBag, Star, HelpCircle, MessageSquare, Award, CheckCircle, ArrowLeft,
  Volume2, VolumeX, ArrowRight
} from 'lucide-react';
import { Entrepreneur, Product, Review } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { playEntrepreneurWelcomeExperience, formatWelcomeSpokenText } from '../utils/welcomeSound';

interface ProfileDetailsProps {
  entrepreneur: Entrepreneur;
  onClose: () => void;
  onAddReview: (entrepreneurId: string, review: Review) => void;
}

type ActiveTab = 'bio' | 'products' | 'reviews' | 'faq';

export default function ProfileDetails({ entrepreneur, onClose, onAddReview }: ProfileDetailsProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('bio');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [isWelcomeFading, setIsWelcomeFading] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(true);
  const stopAudioRef = useRef<(() => void) | null>(null);
  const { t, translateCategory } = useLanguage();

  const spokenGreetingText = formatWelcomeSpokenText(
    entrepreneur.welcomeTitle || `Bienvenidos a ${entrepreneur.businessName}`,
    entrepreneur.welcomeQuote || entrepreneur.description
  );

  // Dismiss only the visual welcome curtain — let the voice continue playing until finished
  const dismissWelcome = () => {
    setIsWelcomeFading(true);
    window.setTimeout(() => {
      setShowWelcome(false);
    }, 320);
  };

  // Play warm motivating voice + organic soundscape immediately; only stop on mute or modal close
  useEffect(() => {
    let fadeTimer: number | undefined;
    let hideTimer: number | undefined;
    let curtainClosed = false;

    const closeWelcomeCurtain = (delayMs = 450) => {
      if (curtainClosed) return;
      curtainClosed = true;
      fadeTimer = window.setTimeout(() => {
        setIsWelcomeFading(true);
      }, delayMs);
      hideTimer = window.setTimeout(() => {
        setShowWelcome(false);
      }, delayMs + 340);
    };

    if (!isMuted) {
      setIsAudioPlaying(true);
      stopAudioRef.current = playEntrepreneurWelcomeExperience({
        entrepreneurId: entrepreneur.id,
        spokenText: spokenGreetingText,
        theme: entrepreneur.soundTheme || 'breeze',
        onVoiceEnded: () => {
          setIsAudioPlaying(false);
          stopAudioRef.current = null;
          closeWelcomeCurtain(450);
        },
      });
    } else {
      setIsAudioPlaying(false);
      closeWelcomeCurtain(2200);
    }

    // Safety guard hides curtain only — never interrupts ongoing voice
    const safetyTimer = window.setTimeout(() => {
      closeWelcomeCurtain(0);
    }, 12500);

    return () => {
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
      window.clearTimeout(safetyTimer);
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
    };
  }, [entrepreneur.id, entrepreneur.soundTheme, spokenGreetingText]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isMuted) {
      setIsMuted(true);
      setIsAudioPlaying(false);
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
    } else {
      setIsMuted(false);
      setIsAudioPlaying(true);
      stopAudioRef.current = playEntrepreneurWelcomeExperience({
        entrepreneurId: entrepreneur.id,
        spokenText: spokenGreetingText,
        theme: entrepreneur.soundTheme || 'breeze',
        onVoiceEnded: () => {
          setIsAudioPlaying(false);
          stopAudioRef.current = null;
        },
      });
    }
  };

  // Lock background page scroll while profile detail sheet is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage((prev) => {
          if (prev) return null;
          onClose();
          return null;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Google Login Simulated State
  const [googleUser, setGoogleUser] = useState<{ name: string; email: string; avatar: string } | null>(() => {
    try {
      const saved = localStorage.getItem('entre_nosotras_google_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [showAccountPicker, setShowAccountPicker] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  // New Review Form States
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewError, setReviewError] = useState('');

  // Accordion faq states
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const cleanPhone = entrepreneur.phone.replace(/[^\d]/g, '');
  const whatsappDirectUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `¡Hola, ${entrepreneur.name}! 👋\n\nTe escribo desde la plataforma de la comunidad *Entre Nosotras*. Vi tu perfil de *${entrepreneur.businessName}* (${entrepreneur.category}) y me interesó muchísimo tu trabajo.\n\nMe gustaría consultar tu disponibilidad de turnos, conocer más sobre tus servicios y cómo coordinar una cita.\n\n¡Muchas gracias! 😊`
  )}`;

  const handleInquireProduct = (product: Product) => {
    const priceText = product.price !== undefined ? `💰 *Precio:* $${product.price.toLocaleString('es-AR')}` : '💰 *Precio:* Cotización personalizada';
    const textMsg = `¡Hola, ${entrepreneur.name}! 👋\n\nTe escribo desde la plataforma de la comunidad *Entre Nosotras*. Vi tu servicio/producto en tu vitrina digital y me interesó muchísimo:\n\n📌 *${product.name}*\n${priceText}\n\nMe gustaría consultarte sobre la disponibilidad para reservar este servicio, los horarios en los que trabajas y cómo podemos coordinar.\n\n¡Muchas gracias de antemano! 😊`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(textMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleGoogleLogin = (user: { name: string; email: string; avatar: string }) => {
    setIsLoggingIn(true);
    setTimeout(() => {
      setGoogleUser(user);
      localStorage.setItem('entre_nosotras_google_user', JSON.stringify(user));
      setIsLoggingIn(false);
      setShowAccountPicker(false);
    }, 900);
  };

  const handleGoogleLogout = () => {
    setGoogleUser(null);
    localStorage.removeItem('entre_nosotras_google_user');
  };

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim() || !customEmail.trim()) return;

    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(customName)}&background=f45f44&color=fff&size=128`;

    handleGoogleLogin({
      name: customName.trim(),
      email: customEmail.trim(),
      avatar
    });
  };

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();

    const authorName = googleUser ? googleUser.name : reviewAuthor.trim();
    if (!authorName || !reviewComment.trim()) {
      setReviewError('Por favor redacta un comentario para tu reseña.');
      return;
    }

    const newRevList: Review = {
      id: `rev-${Date.now()}`,
      author: authorName,
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: 'Recientemente',
      avatar: googleUser ? googleUser.avatar : undefined,
      isGoogleVerified: !!googleUser
    };

    onAddReview(entrepreneur.id, newRevList);
    setReviewSuccess(true);
    setReviewError('');
    setReviewComment('');
    setReviewRating(5);

    setTimeout(() => {
      setReviewSuccess(false);
    }, 4500);
  };

  return (
    <div
      id="p-modal-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center sm:p-4 md:p-6 bg-[#faf8f6] sm:bg-black/65 sm:backdrop-blur-xs"
    >
      <div
        id="p-modal-card"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full h-full sm:h-auto sm:max-h-[92vh] sm:max-w-5xl bg-[#faf8f6] sm:rounded-3xl shadow-2xl border-0 sm:border sm:border-gray-200/80 overflow-hidden flex flex-col"
      >
        {/* Slim Sticky Top Bar (~52px) — leaves >90% of screen height for reading & scrolling */}
        <div className="bg-[#3d2c29] text-white px-4 sm:px-6 h-14 flex items-center justify-between gap-3 border-b border-white/10 shrink-0">
          <button
            id="btn-close-pmodal"
            onClick={onClose}
            type="button"
            className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#f5ddd3] text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#f45f44]" />
            <span>{t('profile.backToDirectory')}</span>
          </button>

          <span className="text-xs font-semibold text-[#e9c8bc] hidden sm:inline truncate max-w-sm">
            {entrepreneur.businessName}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            {(isAudioPlaying || isMuted) && (
              <button
                onClick={toggleMute}
                type="button"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-white/10 text-[#f5ddd3] transition cursor-pointer"
                aria-label={isMuted ? t('profile.unmuteSound') : t('profile.muteSound')}
                title={isMuted ? t('profile.unmuteSound') : t('profile.muteSound')}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#f45f44]" />}
              </button>
            )}
            <button
              onClick={onClose}
              type="button"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full hover:bg-white/10 text-white transition cursor-pointer shrink-0"
              title={t('profile.close')}
              aria-label={t('profile.close')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Brief Atmospheric Welcome Curtain before revealing profile details */}
        {showWelcome && (
          <div
            onClick={dismissWelcome}
            className={`absolute inset-0 z-30 flex flex-col items-center justify-center p-6 sm:p-10 text-center transition-opacity duration-300 cursor-pointer overflow-hidden ${
              isWelcomeFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            {/* Soft blurred photographic ambiance backdrop */}
            <img
              src={entrepreneur.coverImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover scale-105 blur-md opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#2a1d1b]/92 via-[#3d2c29]/88 to-[#1f1412]/94" />

            {/* Top right audio & close controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex items-center gap-2"
            >
              <button
                type="button"
                onClick={toggleMute}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-[#f5ddd3] border border-white/15 transition cursor-pointer"
                aria-label={isMuted ? t('profile.unmuteSound') : t('profile.muteSound')}
                title={isMuted ? t('profile.unmuteSound') : t('profile.muteSound')}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#f45f44]" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition cursor-pointer"
                aria-label={t('profile.close')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Welcome Card Content */}
            <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center space-y-5 animate-fadeIn">
              {/* Framed Portrait */}
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-2 border-[#e9c8bc]/70 shadow-2xl bg-[#3d2c29]">
                  <img
                    src={entrepreneur.avatar}
                    alt={entrepreneur.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${entrepreneur.avatarPos || 'object-top'}`}
                  />
                </div>
              </div>

              {/* Category Kicker */}
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e9c8bc]">
                {translateCategory(entrepreneur.category)}
              </p>

              {/* Main Welcome Headline */}
              <h2 className="font-sans font-extrabold text-2xl sm:text-4xl text-white leading-tight tracking-tight text-balance">
                {entrepreneur.welcomeTitle || `${t('profile.welcomePrefix')} ${entrepreneur.businessName}`}
              </h2>

              {/* Brief Entrepreneur Heartfelt Summary */}
              <p className="text-sm sm:text-base text-[#f5ddd3] font-light leading-relaxed max-w-md text-balance">
                {entrepreneur.welcomeQuote || entrepreneur.description}
              </p>

              {/* Quick Enter CTA */}
              <div className="pt-2 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissWelcome();
                  }}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#f45f44] hover:bg-[#ff6f55] text-white text-xs sm:text-sm font-bold shadow-lg transition cursor-pointer"
                >
                  <span>{t('profile.enterProfile')}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Single Unified Scrollable View (Cover + Identity + Sticky Tabs + Full Content) */}
        <div id="pmodal-body" className="flex-1 overflow-y-auto overscroll-contain">

          {/* Clean Scenic Cover Banner (no text clutter inside image) */}
          <div id="pmodal-header" className="relative h-36 sm:h-48 bg-[#2a1d1b] overflow-hidden">
            <img
              src={entrepreneur.coverImage}
              alt={entrepreneur.businessName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
          </div>

          {/* Spacious Identity Header & Immediate Contact Bar */}
          <div className="bg-white border-b border-gray-200/80 px-5 sm:px-8 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6 relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5 min-w-0 flex-1">
                {/* Profile Avatar (only element overlapping the cover edge) */}
                <div className="-mt-10 sm:-mt-12 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-4 border-white overflow-hidden shadow-lg bg-white shrink-0">
                  <img
                    src={entrepreneur.avatar}
                    alt={entrepreneur.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${entrepreneur.avatarPos || 'object-top'}`}
                  />
                </div>

                {/* Title & Clean Unboxed Metadata on crisp white canvas */}
                <div className="space-y-1.5 pt-0.5 sm:pt-4 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#f45f44] tracking-wide">
                      {translateCategory(entrepreneur.category)}
                    </span>
                    {entrepreneur.isPremium && (
                      <>
                        <span className="text-gray-300" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                          <Award className="w-3.5 h-3.5 text-amber-500" />
                          {t('card.active')}
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className="font-sans font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#3d2c29] leading-tight text-balance">
                    {entrepreneur.businessName}
                  </h2>

                  {entrepreneur.slogan && (
                    <p className="text-xs sm:text-sm italic font-medium text-[#b9412d]">
                      “{entrepreneur.slogan}”
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-gray-600 font-medium">
                    <span>{t('card.by')} <strong className="text-gray-800">{entrepreneur.name}</strong></span>
                    <span className="text-gray-300" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#f45f44] shrink-0" />
                      {entrepreneur.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Tabular Rating Readout */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700 sm:pt-4 shrink-0 tabular-nums">
                <Star className={`w-4 h-4 ${entrepreneur.reviewsCount > 0 ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                <span className="font-bold text-gray-900">
                  {entrepreneur.reviewsCount > 0 ? `${entrepreneur.rating.toFixed(1)} / 5.0` : '0.0 / 5.0'}
                </span>
                <span className="text-gray-400" aria-hidden="true">·</span>
                <span className="text-gray-500">
                  {entrepreneur.reviewsCount} {t('profile.opinions')}
                </span>
              </div>
            </div>

            {/* Quick Action Strip (Always accessible on Mobile & Desktop without hunting) */}
            <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition shadow-xs whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>{t('profile.chatOnWhatsapp')}</span>
              </a>

              <a
                href={`https://instagram.com/${entrepreneur.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 transition whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-pink-600 shrink-0" />
                <span>{entrepreneur.instagram}</span>
              </a>

              <a
                href={`tel:${entrepreneur.phone.replace(/\s+/g, '')}`}
                className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 transition whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{entrepreneur.phone}</span>
              </a>

              {entrepreneur.email && (
                <a
                  href={`mailto:${entrepreneur.email}`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold text-gray-700 transition whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="truncate max-w-[200px]">{entrepreneur.email}</span>
                </a>
              )}

              {entrepreneur.catalogUrl && (
                <a
                  href={entrepreneur.catalogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f45f44] hover:bg-[#e14d33] text-white text-xs font-bold transition shadow-xs whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>{t('profile.fullCatalogBtn')}</span>
                </a>
              )}

              {entrepreneur.externalLinks && entrepreneur.externalLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    idx === 0
                      ? 'bg-[#f45f44] hover:bg-[#e14d33] text-white shadow-xs'
                      : 'bg-[#faf0ec] hover:bg-[#f5ddd3] border border-[#f8d7ce] text-[#3d2c29]'
                  }`}
                >
                  <ExternalLink className={`w-3.5 h-3.5 shrink-0 ${idx === 0 ? 'text-white' : 'text-[#f45f44]'}`} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Sticky Navigation Tabs inside the scroll area */}
          <div id="pmodal-navigation" className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-5 sm:px-8 border-b border-gray-200 flex overflow-x-auto gap-5 sm:gap-8 scrollbar-none select-none">
            <button
              id="tab-bio"
              type="button"
              onClick={() => setActiveTab('bio')}
              className={`min-h-[46px] py-3 text-xs sm:text-sm font-bold border-b-2 transition duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'bio' ? 'border-[#f45f44] text-[#f45f44]' : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t('profile.tabBio')}
            </button>
            <button
              id="tab-products"
              type="button"
              onClick={() => setActiveTab('products')}
              className={`min-h-[46px] py-3 text-xs sm:text-sm font-bold border-b-2 transition duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'products' ? 'border-[#f45f44] text-[#f45f44]' : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t('profile.tabProducts')} ({entrepreneur.products.length})
            </button>
            <button
              id="tab-reviews"
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`min-h-[46px] py-3 text-xs sm:text-sm font-bold border-b-2 transition duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'reviews' ? 'border-[#f45f44] text-[#f45f44]' : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t('profile.tabReviews')} ({entrepreneur.reviews.length})
            </button>
            <button
              id="tab-faq"
              type="button"
              onClick={() => setActiveTab('faq')}
              className={`min-h-[46px] py-3 text-xs sm:text-sm font-bold border-b-2 transition duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'faq' ? 'border-[#f45f44] text-[#f45f44]' : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              {t('profile.tabFaq')}
            </button>
          </div>

          {/* Spacious Tab Content */}
          <div className="p-5 sm:p-8 lg:p-10 space-y-8">
            {activeTab === 'bio' && (
              <div id="view-tab-bio" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Main Bio Story */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 space-y-5">
                  <h3 className="font-sans font-bold text-gray-900 text-lg sm:text-xl border-b border-gray-100 pb-3">
                    {t('profile.storyTitle')}
                  </h3>
                  <p className="text-gray-700 font-normal text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {entrepreneur.fullBio}
                  </p>
                  <div className="p-4 sm:p-5 bg-[#faf0ec]/70 rounded-2xl border border-[#f8d7ce] flex items-start gap-3">
                    <Star className="w-5 h-5 text-[#f45f44] shrink-0 fill-[#f45f44] mt-0.5" />
                    <p className="text-xs sm:text-sm text-[#523d39] leading-relaxed">
                      <strong>{t('profile.promiseTitle')}</strong> {t('profile.promiseText')}
                    </p>
                  </div>
                </div>

                {/* Direct Channels Card */}
                <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/80 p-6 space-y-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#3d2c29] border-b border-gray-100 pb-3">
                    {t('profile.directContact')}
                  </h4>

                  <div className="space-y-3">
                    <a
                      id="contact-instagram"
                      href={`https://instagram.com/${entrepreneur.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 text-sm text-gray-700 hover:text-[#f45f44] transition-colors"
                    >
                      <Instagram className="w-4 h-4 text-pink-600 shrink-0" />
                      <span className="truncate font-medium">{entrepreneur.instagram}</span>
                    </a>

                    {entrepreneur.email && (
                      <a
                        id="contact-email"
                        href={`mailto:${entrepreneur.email}`}
                        className="min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 text-sm text-gray-700 hover:text-[#f45f44] transition-colors"
                      >
                        <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="truncate font-medium">{entrepreneur.email}</span>
                      </a>
                    )}

                    <a
                      id="contact-phone"
                      href={`tel:${entrepreneur.phone.replace(/\s+/g, '')}`}
                      className="min-h-[44px] flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 text-sm text-gray-700 hover:text-[#f45f44] transition-colors"
                    >
                      <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="truncate font-medium">{entrepreneur.phone}</span>
                    </a>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    {entrepreneur.catalogUrl && (
                      <a
                        id="btn-bio-catalog"
                        href={entrepreneur.catalogUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold rounded-xl bg-[#f45f44] text-white hover:bg-[#e14d33] transition-all cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4 shrink-0" />
                        <span>{t('profile.fullCatalogBtn')}</span>
                      </a>
                    )}

                    {entrepreneur.externalLinks && entrepreneur.externalLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                          idx === 0
                            ? 'bg-[#f45f44] text-white hover:bg-[#e14d33]'
                            : 'bg-[#faf0ec] text-[#3d2c29] border border-[#f8d7ce] hover:bg-[#f5ddd3]'
                        }`}
                      >
                        <ExternalLink className={`w-4 h-4 shrink-0 ${idx === 0 ? 'text-white' : 'text-[#f45f44]'}`} />
                        <span>{link.label}</span>
                      </a>
                    ))}

                    <a
                      id="btn-fast-chat-bio"
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 text-white shrink-0" />
                      <span>{t('profile.chatOnWhatsapp')}</span>
                    </a>
                    <p className="text-xs text-gray-500 text-center leading-relaxed">
                      {t('profile.chatHelperText')}
                    </p>
                  </div>
                </div>

                {/* Reference Work Gallery Preview right inside Bio Tab */}
                {entrepreneur.galleryImages && entrepreneur.galleryImages.length > 0 && (
                  <div className="lg:col-span-12 bg-white rounded-2xl border border-gray-200/80 p-6 sm:p-7 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
                      <h3 className="font-sans font-bold text-gray-900 text-lg sm:text-xl">
                        {t('profile.recentWorkGallery')}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('products')}
                        className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#faf0ec] hover:bg-[#f5ddd3] text-[#3d2c29] text-xs font-bold transition cursor-pointer self-start sm:self-auto"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#f45f44] shrink-0" />
                        <span>{t('profile.tabProducts')} ({entrepreneur.products.length})</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                      {entrepreneur.galleryImages.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setLightboxImage(img)}
                          className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200/80 shadow-xs cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#f45f44]"
                          aria-label={img.alt}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-[center_22%] group-hover:scale-105 transition-transform duration-500"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'products' && (
              <div id="view-tab-products" className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-gray-200/80 pb-4">
                  <div>
                    <h3 className="font-sans font-bold text-gray-900 text-lg sm:text-xl">{t('profile.catalogTitle')}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{t('profile.catalogSubtitle')}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#f45f44] shrink-0">
                    {translateCategory(entrepreneur.category)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {entrepreneur.products.map((p) => (
                    <div
                      key={p.id}
                      id={`product-card-${p.id}`}
                      className="group border border-gray-200/80 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      <div>
                        {p.beforeImage && p.afterImage ? (
                          <div className="relative h-52 bg-gray-200 overflow-hidden shrink-0 grid grid-cols-2 gap-0.5 p-0.5">
                            <div className="relative h-full overflow-hidden group/before">
                              <img
                                src={p.beforeImage}
                                alt={`${p.name} ${t('profile.before')}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/before:scale-105"
                              />
                              <span className="absolute bottom-2 left-2 bg-black/80 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                                {t('profile.before')}
                              </span>
                            </div>

                            <div className="relative h-full overflow-hidden group/after">
                              <img
                                src={p.afterImage}
                                alt={`${p.name} ${t('profile.after')}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/after:scale-105"
                              />
                              <span className="absolute bottom-2 right-2 bg-emerald-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                                {t('profile.after')}
                              </span>
                            </div>

                            {p.tag && (
                              <span className="absolute top-2.5 left-2.5 z-10 bg-[#f45f44] text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-xs">
                                {p.tag}
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="relative h-52 sm:h-56 bg-gray-100 overflow-hidden shrink-0">
                            <img
                              src={p.image}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {p.tag && (
                              <span className="absolute top-3 left-3 bg-[#3d2c29]/90 text-[#f5ddd3] text-[11px] font-semibold px-2.5 py-1 rounded-md">
                                {p.tag}
                              </span>
                            )}
                            {p.price !== undefined && (
                              <span className="absolute bottom-3 right-3 bg-black/80 text-white font-mono text-xs font-bold px-3 py-1 rounded-lg tabular-nums">
                                ${p.price.toLocaleString()}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="p-5 space-y-2">
                          <div className="flex justify-between items-start gap-3">
                            <h4 className="font-sans font-bold text-[#3d2c29] text-base group-hover:text-[#f45f44] transition-colors">
                              {p.name}
                            </h4>
                            {p.price !== undefined ? (
                              <span className="text-[#f45f44] font-bold text-sm whitespace-nowrap tabular-nums">${p.price.toLocaleString()}</span>
                            ) : (
                              <span className="text-[#f45f44] font-semibold text-xs whitespace-nowrap">
                                {t('profile.quotePrice')}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed">{p.description}</p>
                        </div>
                      </div>

                      <div className="p-5 pt-1 flex flex-col sm:flex-row gap-2.5">
                        {p.actionUrl && p.actionLabel && (
                          <a
                            href={p.actionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold text-white bg-[#f45f44] hover:bg-[#e14d33] rounded-xl transition duration-200 cursor-pointer"
                          >
                            <ExternalLink className="w-4 h-4 shrink-0" />
                            <span>{p.actionLabel}</span>
                          </a>
                        )}
                        <button
                          id={`btn-inquire-prod-${p.id}`}
                          onClick={() => handleInquireProduct(p)}
                          type="button"
                          className="min-h-[44px] flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold text-[#faf0ec] bg-[#3d2c29] hover:bg-[#523d39] rounded-xl transition duration-200 cursor-pointer"
                        >
                          <ShoppingBag className="w-4 h-4 text-[#f45f44] shrink-0" />
                          <span>{t('profile.checkStock')}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {entrepreneur.galleryImages && entrepreneur.galleryImages.length > 0 && (
                  <div className="pt-4 space-y-4">
                    <h4 className="font-sans font-bold text-gray-900 text-base sm:text-lg border-b border-gray-200/80 pb-2.5">
                      {t('profile.recentWorkGallery')}
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                      {entrepreneur.galleryImages.map((img, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setLightboxImage(img)}
                          className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200/80 shadow-xs cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-[#f45f44]"
                          aria-label={img.alt}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-[center_22%] group-hover:scale-105 transition-transform duration-500"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {entrepreneur.catalogUrl ? (
                  <div className="mt-4 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#3d2c29] to-[#523d39] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-md">
                    <div className="space-y-1.5 max-w-xl">
                      <h4 className="font-sans font-extrabold text-lg sm:text-xl text-white">
                        {t('profile.fullCatalogTitle')}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#f5ddd3] leading-relaxed">
                        {t('profile.fullCatalogDesc')}
                      </p>
                    </div>
                    <a
                      id="btn-full-catalog-cta"
                      href={entrepreneur.catalogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#f45f44] hover:bg-[#ff6f55] text-white text-xs sm:text-sm font-bold shadow-md transition whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" />
                      <span>{t('profile.fullCatalogBtn')}</span>
                    </a>
                  </div>
                ) : entrepreneur.externalLinks && entrepreneur.externalLinks.length > 0 ? (
                  <div className="mt-4 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#3d2c29] to-[#523d39] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-md">
                    <div className="space-y-1.5 max-w-xl">
                      <h4 className="font-sans font-extrabold text-lg sm:text-xl text-white">
                        {t('profile.officialLinksTitle')}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#f5ddd3] leading-relaxed">
                        {t('profile.officialLinksDesc')}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {entrepreneur.externalLinks.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-sm transition whitespace-nowrap ${
                            idx === 0
                              ? 'bg-[#f45f44] hover:bg-[#ff6f55] text-white'
                              : 'bg-white/10 hover:bg-white/20 text-[#f5ddd3] border border-white/15'
                          }`}
                        >
                          <ExternalLink className="w-4 h-4 shrink-0" />
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : entrepreneur.instagram ? (
                  <div className="mt-4 p-6 sm:p-7 rounded-2xl bg-[#faf0ec] border border-[#f8d7ce] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1.5 max-w-xl">
                      <h4 className="font-sans font-extrabold text-base sm:text-lg text-[#3d2c29]">
                        {entrepreneur.businessName} · {entrepreneur.instagram}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#523d39] leading-relaxed">
                        {t('profile.catalogSubtitle')}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <a
                        href={`https://instagram.com/${entrepreneur.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#3d2c29] hover:bg-[#523d39] text-[#f5ddd3] text-xs sm:text-sm font-bold transition whitespace-nowrap"
                      >
                        <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
                        <span>{entrepreneur.instagram}</span>
                      </a>
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition whitespace-nowrap"
                      >
                        <MessageSquare className="w-4 h-4 shrink-0" />
                        <span>{t('profile.chatOnWhatsapp')}</span>
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div id="view-tab-reviews" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Accumulated listing of client voices */}
                <div className="lg:col-span-7 space-y-5">
                  <h3 className="font-sans font-bold text-gray-900 text-lg sm:text-xl border-b border-gray-200/80 pb-3">
                    {t('profile.communityReviewsTitle')} ({entrepreneur.reviews.length})
                  </h3>

                  {entrepreneur.reviews.length > 0 ? (
                    <div className="space-y-4">
                      {entrepreneur.reviews.map((r) => (
                        <div
                          key={r.id}
                          id={`review-item-${r.id}`}
                          className="p-5 border border-gray-200/80 rounded-2xl bg-white space-y-3"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              {r.avatar ? (
                                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200">
                                  <img src={r.avatar} alt={r.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                              ) : (
                                <div className="w-9 h-9 rounded-full bg-orange-100 text-[#f45f44] flex items-center justify-center text-xs font-bold uppercase">
                                  {r.author.charAt(0)}
                                </div>
                              )}
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-sans font-bold text-gray-900 text-sm">{r.author}</span>
                                {r.isGoogleVerified && (
                                  <span className="text-[11px] font-semibold text-blue-700">
                                    · G Verificado
                                  </span>
                                )}
                              </div>
                            </div>
                            <span className="text-xs text-gray-400 font-medium shrink-0">{r.date}</span>
                          </div>

                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < r.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-gray-200'
                                }`}
                              />
                            ))}
                          </div>

                          <p className="text-sm text-gray-700 leading-relaxed">{r.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div id="no-reviews-box" className="p-8 border border-dashed border-gray-300 rounded-2xl bg-white text-center space-y-2.5">
                      <div className="w-11 h-11 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto">
                        <Star className="w-5 h-5" />
                      </div>
                      <h4 className="text-base font-bold text-gray-900">{t('profile.noReviewsTitle')}</h4>
                      <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                        {t('profile.noReviewsDesc', { name: entrepreneur.businessName })}
                      </p>
                    </div>
                  )}
                </div>

                {/* Review Form Column */}
                <div className="lg:col-span-5">
                  {!googleUser ? (
                    <div id="google-auth-card" className="p-6 border border-gray-200/80 rounded-2xl bg-white shadow-xs text-center space-y-4">
                      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
                        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                        </svg>
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="font-sans font-bold text-gray-900 text-base">{t('profile.leaveReview')}</h4>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {t('profile.googleNotice')}
                        </p>
                      </div>

                      {isLoggingIn ? (
                        <div className="flex flex-col items-center justify-center py-4 gap-2">
                          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          <span className="text-xs text-gray-500 font-medium">{t('profile.connectingGoogle')}</span>
                        </div>
                      ) : showAccountPicker ? (
                        <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-left space-y-2.5">
                          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{t('profile.chooseAccount')}</p>

                          <button
                            type="button"
                            onClick={() => handleGoogleLogin({
                              name: 'Alejandra Studios',
                              email: 'alejandrastudios@gmail.com',
                              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
                            })}
                            className="min-h-[44px] w-full flex items-center gap-2.5 p-2.5 bg-white rounded-lg border border-gray-200 hover:border-blue-400 text-left transition text-xs cursor-pointer"
                          >
                            <div className="w-7 h-7 rounded-full overflow-hidden border border-gray-200 shrink-0">
                              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150" alt="Alejandra Studios" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                            </div>
                            <div className="truncate">
                              <p className="font-bold text-gray-800 leading-none">Alejandra Studios</p>
                              <p className="text-[11px] text-gray-500 truncate mt-0.5">alejandrastudios@gmail.com</p>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleGoogleLogin({
                              name: 'Invitado Comunidad',
                              email: 'invitado.comunidad@gmail.com',
                              avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150'
                            })}
                            className="min-h-[44px] w-full flex items-center gap-2.5 p-2.5 bg-white rounded-lg border border-gray-200 hover:border-blue-400 text-left transition text-xs cursor-pointer"
                          >
                            <div className="w-7 h-7 rounded-full overflow-hidden border border-gray-200 shrink-0">
                              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150" alt="Invitado Comunidad" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                            </div>
                            <div className="truncate">
                              <p className="font-bold text-gray-800 leading-none">{t('profile.guestAccount')}</p>
                              <p className="text-[11px] text-gray-500 truncate mt-0.5">invitado.comunidad@gmail.com</p>
                            </div>
                          </button>

                          {!showCustomInput ? (
                            <button
                              type="button"
                              onClick={() => setShowCustomInput(true)}
                              className="min-h-[40px] w-full py-1.5 text-center text-xs font-bold text-[#f45f44] hover:underline cursor-pointer"
                            >
                              {t('profile.useOtherAccount')}
                            </button>
                          ) : (
                            <form onSubmit={handleCustomGoogleSubmit} className="pt-2 border-t border-gray-200 space-y-2">
                              <input
                                type="text"
                                value={customName}
                                onChange={(e) => setCustomName(e.target.value)}
                                placeholder="Nombre en tu Google"
                                className="w-full px-3 py-2 text-xs border border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                required
                              />
                              <input
                                type="email"
                                value={customEmail}
                                onChange={(e) => setCustomEmail(e.target.value)}
                                placeholder="ejemplo@gmail.com"
                                className="w-full px-3 py-2 text-xs border border-gray-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                required
                              />
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  onClick={() => setShowCustomInput(false)}
                                  className="min-h-[40px] flex-1 py-1.5 text-xs border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
                                >
                                  {t('profile.cancel')}
                                </button>
                                <button
                                  type="submit"
                                  className="min-h-[40px] flex-1 py-1.5 text-xs bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-bold cursor-pointer"
                                >
                                  {t('profile.save')}
                                </button>
                              </div>
                            </form>
                          )}
                        </div>
                      ) : (
                        <button
                          id="btn-google-signin"
                          type="button"
                          onClick={() => setShowAccountPicker(true)}
                          className="min-h-[44px] w-full flex items-center justify-center gap-2.5 py-2.5 px-4 text-xs sm:text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 rounded-xl shadow-xs transition cursor-pointer"
                        >
                          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                          </svg>
                          <span>{t('profile.googleSignIn')}</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <form
                      id="form-write-review"
                      onSubmit={submitReview}
                      className="p-6 border border-gray-200/80 rounded-2xl bg-white shadow-xs space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0">
                            <img src={googleUser.avatar} alt={googleUser.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-gray-900 truncate">{googleUser.name}</p>
                            <p className="text-[11px] text-gray-500 truncate">{googleUser.email}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleGoogleLogout}
                          className="min-h-[36px] px-2 text-xs font-semibold text-gray-500 hover:text-[#f45f44] transition underline cursor-pointer shrink-0"
                        >
                          {t('profile.logout')}
                        </button>
                      </div>

                      {reviewSuccess && (
                        <div id="review-success-banner" className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-start gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{t('profile.reviewSuccess')}</span>
                        </div>
                      )}

                      {reviewError && (
                        <div id="review-error-banner" className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 rounded-xl font-medium">
                          {reviewError}
                        </div>
                      )}

                      <div>
                        <span className="block text-xs font-bold text-gray-700 mb-2">{t('profile.ratingLabel')}</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => {
                            const starValue = i + 1;
                            return (
                              <button
                                key={i}
                                id={`star-btn-${starValue}`}
                                type="button"
                                onClick={() => setReviewRating(starValue)}
                                className="min-w-[40px] min-h-[40px] flex items-center justify-center hover:scale-110 transition duration-150 cursor-pointer"
                              >
                                <Star
                                  className={`w-6 h-6 cursor-pointer ${
                                    starValue <= reviewRating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-gray-300 hover:text-amber-300'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="textarea-rev-comment" className="block text-xs font-bold text-gray-700 mb-1.5">
                          {t('profile.yourMessageLabel')}
                        </label>
                        <textarea
                          id="textarea-rev-comment"
                          rows={4}
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder={t('profile.messagePlaceholder')}
                          className="w-full px-3.5 py-2.5 text-sm border border-gray-200 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] resize-none"
                          required
                        />
                      </div>

                      <button
                        id="btn-submit-review"
                        type="submit"
                        className="min-h-[44px] w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition cursor-pointer"
                      >
                        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="white" />
                        </svg>
                        <span>{t('profile.submitVerifiedReview')}</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div id="view-tab-faq" className="space-y-5 max-w-3xl mx-auto">
                <h3 className="font-sans font-bold text-gray-900 text-lg sm:text-xl border-b border-gray-200/80 pb-3">
                  {t('profile.faqTitle', { name: entrepreneur.businessName })}
                </h3>

                <div id="faq-accordions-group" className="space-y-3">
                  {entrepreneur.faqs.map((faq, index) => {
                    const isOpen = expandedFaq === index;
                    return (
                      <div
                        key={index}
                        id={`faq-item-${index}`}
                        className="border border-gray-200/80 rounded-2xl overflow-hidden bg-white"
                      >
                        <button
                          id={`faq-btn-${index}`}
                          type="button"
                          onClick={() => setExpandedFaq(isOpen ? null : index)}
                          className="min-h-[52px] w-full flex items-center justify-between gap-4 p-4 sm:p-5 bg-white text-left hover:bg-gray-50 transition cursor-pointer"
                        >
                          <span className="font-bold text-sm sm:text-base text-gray-900 flex items-center gap-2.5">
                            <HelpCircle className="w-4 h-4 text-[#f45f44] shrink-0" />
                            <span>{faq.question}</span>
                          </span>
                          <span className="text-[#f45f44] font-bold text-lg select-none shrink-0">
                            {isOpen ? '−' : '+'}
                          </span>
                        </button>

                        {isOpen && (
                          <div id={`faq-panel-${index}`} className="px-4 sm:px-5 pb-5 pt-1 border-t border-gray-100 text-sm text-gray-700 leading-relaxed whitespace-pre-line bg-white">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quiet end-of-scroll back button (no fixed bottom bar blocking screen height) */}
            <div className="pt-4 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3d2c29] hover:bg-[#523d39] text-[#f5ddd3] text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#f45f44]" />
                <span>{t('profile.backToDirectory')}</span>
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{t('profile.contactEntrepreneur')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="self-end min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition cursor-pointer"
              aria-label={t('profile.close')}
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-full max-h-[75vh] rounded-2xl overflow-hidden bg-black/40 border border-white/10 flex items-center justify-center">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-200 text-center font-medium px-2">
              {lightboxImage.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
