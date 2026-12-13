/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Store, Tag, Calendar, Users, BookOpen, HeartHandshake, Phone, ArrowRight, Sparkles 
} from 'lucide-react';
import { ActiveTab } from './Navbar';
import { useLanguage } from '../i18n/LanguageContext';
import { LOCAL_IMAGES } from '../assets/localImages';

interface HomepageDoorwaysProps {
  onNavigate: (tab: ActiveTab) => void;
  totalEntrepreneursCount?: number;
}

interface FastImageProps {
  src: string;
  alt: string;
  className?: string;
  isEager?: boolean;
}

function FastImage({ src, alt, className = '', isEager = true }: FastImageProps) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, [src]);

  return (
    <div className="relative w-full h-full bg-[#2a1d1b] overflow-hidden">
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse" />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={isEager ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-90'}`}
      />
    </div>
  );
}
function DoorwayFallbackArt({ variant }: { variant: 'resources' | 'contact' }) {
  if (variant === 'resources') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#233d34] via-[#2c4f43] to-[#3d2c29] overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 400 220" className="w-full h-full opacity-90" fill="none" aria-hidden="true">
          <circle cx="330" cy="45" r="85" fill="#e9c8bc" fillOpacity="0.1" />
          <circle cx="70" cy="180" r="105" fill="#f45f44" fillOpacity="0.14" />
          <path d="M0 175 Q110 135 215 168 T400 140 L400 220 L0 220 Z" fill="#182b24" fillOpacity="0.45" />
          <rect x="135" y="42" width="130" height="84" rx="18" fill="#ffffff" fillOpacity="0.08" stroke="#e9c8bc" strokeOpacity="0.28" strokeWidth="1.5" />
          <circle cx="200" cy="84" r="24" fill="#f45f44" fillOpacity="0.24" stroke="#f45f44" strokeOpacity="0.65" strokeWidth="1.5" />
          <path d="M200 94 C193 88 187 83 187 77 C187 73 190 70 194 70 C197 70 199 72 200 74 C201 72 203 70 206 70 C210 70 213 73 213 77 C213 83 207 88 200 94 Z" fill="#e9c8bc" />
        </svg>
      </div>
    );
  }
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#2c2233] via-[#3d2c29] to-[#523d39] overflow-hidden flex items-center justify-center">
      <svg viewBox="0 0 400 220" className="w-full h-full opacity-90" fill="none" aria-hidden="true">
        <circle cx="320" cy="175" r="95" fill="#f45f44" fillOpacity="0.14" />
        <circle cx="80" cy="40" r="78" fill="#e9c8bc" fillOpacity="0.12" />
        <path d="M0 155 Q140 190 260 145 T400 165 L400 220 L0 220 Z" fill="#211614" fillOpacity="0.45" />
        <rect x="128" y="44" width="144" height="82" rx="20" fill="#ffffff" fillOpacity="0.08" stroke="#e9c8bc" strokeOpacity="0.3" strokeWidth="1.5" />
        <circle cx="176" cy="85" r="14" fill="#e9c8bc" fillOpacity="0.22" stroke="#e9c8bc" strokeOpacity="0.5" strokeWidth="1.2" />
        <circle cx="224" cy="85" r="14" fill="#f45f44" fillOpacity="0.28" stroke="#f45f44" strokeOpacity="0.6" strokeWidth="1.2" />
        <path d="M188 85 L212 85" stroke="#e9c8bc" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 4" />
      </svg>
    </div>
  );
}
export default function HomepageDoorways({ onNavigate, totalEntrepreneursCount = 10 }: HomepageDoorwaysProps) {
  const { t } = useLanguage();

  const portalCards = [
    {
      id: 'directory',
      tab: 'directory' as ActiveTab,
      badge: t('doorways.directoryBadge'),
      title: t('doorways.directoryTitle'),
      subtitle: '',
      description: t('doorways.directoryDesc'),
      image: LOCAL_IMAGES.directory,
      imagePos: 'object-[center_20%]',
      icon: <Store className="w-5 h-5 text-[#f45f44]" />,
      cta: t('doorways.directoryCta'),
      tagColor: 'bg-[#f45f44] text-white',
      featured: true
    },
    {
      id: 'offers',
      tab: 'offers' as ActiveTab,
      badge: t('doorways.offersBadge'),
      title: t('doorways.offersTitle'),
      subtitle: t('doorways.offersSubtitle'),
      description: t('doorways.offersDesc'),
      image: LOCAL_IMAGES.offers,
      imagePos: 'object-[center_25%]',
      icon: <Tag className="w-5 h-5 text-amber-500" />,
      cta: t('doorways.offersCta'),
      tagColor: 'bg-amber-500 text-white',
      featured: true
    },
    {
      id: 'events',
      tab: 'events' as ActiveTab,
      badge: t('doorways.eventsBadge'),
      title: t('doorways.eventsTitle'),
      subtitle: t('doorways.eventsSubtitle'),
      description: t('doorways.eventsDesc'),
      image: LOCAL_IMAGES.events,
      imagePos: 'object-[center_25%]',
      icon: <Calendar className="w-5 h-5 text-rose-500" />,
      cta: t('doorways.eventsCta'),
      tagColor: 'bg-rose-600 text-white',
      featured: false
    },
    {
      id: 'community',
      tab: 'community' as ActiveTab,
      badge: t('doorways.communityBadge'),
      title: t('doorways.communityTitle'),
      subtitle: t('doorways.communitySubtitle'),
      description: t('doorways.communityDesc'),
      image: LOCAL_IMAGES.community,
      imagePos: 'object-[center_25%]',
      icon: <Users className="w-5 h-5 text-[#f45f44]" />,
      cta: t('doorways.communityCta'),
      tagColor: 'bg-[#3d2c29] text-[#e9c8bc]',
      featured: false
    },
    {
      id: 'blog',
      tab: 'blog' as ActiveTab,
      badge: t('doorways.blogBadge'),
      title: t('doorways.blogTitle'),
      subtitle: t('doorways.blogSubtitle'),
      description: t('doorways.blogDesc'),
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800&h=500',
      imagePos: 'object-[center_25%]',
      icon: <BookOpen className="w-5 h-5 text-purple-600" />,
      cta: t('doorways.blogCta'),
      tagColor: 'bg-purple-600 text-white',
      featured: false
    },
    {
      id: 'resources',
      tab: 'resources' as ActiveTab,
      badge: t('doorways.resourcesBadge'),
      title: t('doorways.resourcesTitle'),
      subtitle: t('doorways.resourcesSubtitle'),
      description: t('doorways.resourcesDesc'),
      image: '',
      visualVariant: 'resources' as const,
      imagePos: 'object-[center_25%]',
      icon: <HeartHandshake className="w-5 h-5 text-emerald-600" />,
      cta: t('doorways.resourcesCta'),
      tagColor: 'bg-emerald-700 text-white',
      featured: false
    },
    {
      id: 'contact',
      tab: 'contact' as ActiveTab,
      badge: t('doorways.contactBadge'),
      title: t('doorways.contactTitle'),
      subtitle: t('doorways.contactSubtitle'),
      description: t('doorways.contactDesc'),
      image: '',
      visualVariant: 'contact' as const,
      imagePos: 'object-[center_20%]',
      icon: <Phone className="w-5 h-5 text-blue-600" />,
      cta: t('doorways.contactCta'),
      tagColor: 'bg-blue-600 text-white',
      featured: false
    }
  ];

  return (
    <section id="homepage-doorways-section" className="my-8 sm:my-12 space-y-8 animate-fadeIn">
      
      {/* Section Header Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3 px-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-widest text-[#f45f44] bg-[#f45f44]/10 border border-[#f45f44]/20">
          <Sparkles className="w-3.5 h-3.5 text-[#f45f44]" />
          {t('hero.portalBadge')}
        </span>
        <h2 className="font-sans font-black text-2xl sm:text-4xl text-[#3d2c29] tracking-tight">
          {t('hero.exploreTitle')}
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
          {t('hero.exploreSubtitle')}
        </p>
      </div>


      {/* Featured Main Portal Cards Grid (Top 2 Prominent) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {portalCards.filter(c => c.featured).map((card) => (
          <div
            key={card.id}
            onClick={() => {
              onNavigate(card.tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group bg-white rounded-3xl border border-gray-200/80 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between relative transform hover:-translate-y-1"
          >
            {/* Top Image Banner */}
            <div className="relative h-56 sm:h-64 bg-gray-100 overflow-hidden">
              <FastImage 
                src={card.image} 
                alt={card.title} 
                isEager={true}
                className={`w-full h-full object-cover ${card.imagePos} group-hover:scale-105 transition-transform duration-500`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className={`font-bold text-[10px] uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md ${card.tagColor}`}>
                  {card.badge}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                {card.subtitle && (
                  <p className="text-xs font-mono text-gray-300 font-bold">{card.subtitle}</p>
                )}
                <h3 className="font-sans font-black text-xl sm:text-2xl leading-tight">
                  {card.title}
                </h3>
              </div>
            </div>

            {/* Bottom Details & Button */}
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed">
                {card.description}
              </p>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#f45f44] group-hover:translate-x-1.5 transition-transform">
                  {card.cta} <ArrowRight className="w-4 h-4" />
                </span>
                <div className="p-2.5 rounded-xl bg-gray-100 text-gray-500 group-hover:bg-[#f45f44] group-hover:text-white transition">
                  {card.icon}
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Secondary Portal Cards Grid (Other 5 Sections) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {portalCards.filter(c => !c.featured).map((card) => (
          <div
            key={card.id}
            onClick={() => {
              onNavigate(card.tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group bg-white rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between relative transform hover:-translate-y-1"
          >
            {/* Top Image Preview */}
            <div className="relative h-44 bg-gray-100 overflow-hidden">
              {card.image ? (
                <FastImage 
                  src={card.image} 
                  alt={card.title} 
                  isEager={true}
                  className={`w-full h-full object-cover ${card.imagePos} group-hover:scale-105 transition-transform duration-500`}
                />
              ) : (
                <DoorwayFallbackArt variant={(card as { visualVariant?: 'resources' | 'contact' }).visualVariant || 'resources'} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              
              <div className="absolute top-3 left-3">
                <span className={`font-bold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm ${card.tagColor}`}>
                  {card.badge}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="font-sans font-bold text-base sm:text-lg leading-snug">
                  {card.title}
                </h3>
              </div>
            </div>

            {/* Content & Action */}
            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <p className="text-xs text-gray-600 font-light leading-relaxed line-clamp-3">
                {card.description}
              </p>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3d2c29] group-hover:text-[#f45f44] group-hover:translate-x-1 transition-all">
                  {card.cta} <ArrowRight className="w-3.5 h-3.5 text-[#f45f44]" />
                </span>
                <div className="p-2 rounded-xl bg-gray-50 text-gray-400 group-hover:bg-[#f45f44]/10 group-hover:text-[#f45f44] transition">
                  {card.icon}
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

