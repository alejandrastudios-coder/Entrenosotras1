/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, MessageCircle, ArrowUpRight, Star } from 'lucide-react';
import { Entrepreneur } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface EntrepreneurCardProps {
  key?: string;
  entrepreneur: Entrepreneur;
  onOpenDetails: (id: string) => void;
}

export default function EntrepreneurCard({ entrepreneur, onOpenDetails }: EntrepreneurCardProps) {
  const { t, translateCategory } = useLanguage();
  const cleanPhone = entrepreneur.phone.replace(/[^\d]/g, '');
  const messageText = `¡Hola, ${entrepreneur.name}! 👋\n\nTe escribo desde la plataforma de la comunidad *Entre Nosotras*. Vi tu perfil de *${entrepreneur.businessName}* (${entrepreneur.category}) y me interesó muchísimo tu trabajo.\n\nMe gustaría consultar disponibilidad de turnos, conocer más sobre tus servicios y cómo coordinar una cita.\n\n¡Muchas gracias! 😊`;
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;

  return (
    <article
      id={`card-${entrepreneur.id}`}
      onClick={() => onOpenDetails(entrepreneur.id)}
      className="group relative flex flex-col bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#f45f44]/30 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
    >
      {/* Cover Banner */}
      <div id={`cover-wrapper-${entrepreneur.id}`} className="relative h-36 sm:h-40 bg-[#2a1d1b] overflow-hidden">
        <img
          src={entrepreneur.coverImage}
          alt={`Banner de ${entrepreneur.businessName}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div id={`overlay-${entrepreneur.id}`} className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

        {/* Quiet status readout in top-right */}
        <span
          id={`status-badge-${entrepreneur.id}`}
          className={`absolute top-3 right-3 px-2.5 py-1 text-[11px] font-semibold rounded-md backdrop-blur-md ${
            entrepreneur.isPendingConfirm
              ? 'bg-amber-900/85 text-amber-100'
              : entrepreneur.status === 'online'
                ? 'bg-emerald-950/75 text-emerald-100'
                : 'bg-black/65 text-gray-200'
          }`}
        >
          {entrepreneur.isPendingConfirm
            ? (entrepreneur.pendingStatusLabel || t('card.pendingConfirm'))
            : (entrepreneur.status === 'online' ? t('card.active') : t('card.offline'))}
        </span>
      </div>

      {/* Avatar & Rating Row */}
      <div id={`avatar-overlapping-${entrepreneur.id}`} className="relative px-5 pt-0 pb-3 flex justify-between items-end">
        <div className="-mt-10 relative">
          <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white">
            <img
              src={entrepreneur.avatar}
              alt={entrepreneur.name}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${entrepreneur.avatarPos || 'object-top'}`}
            />
          </div>
        </div>

        {/* Clean Unboxed Tabular Rating Readout */}
        {entrepreneur.isPendingConfirm ? (
          <div id={`ratings-wrapper-${entrepreneur.id}`} className="text-xs font-semibold text-amber-800 pb-1">
            {t('card.inSelection')}
          </div>
        ) : (
          <div
            id={`ratings-wrapper-${entrepreneur.id}`}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 pb-1 tabular-nums"
            title={entrepreneur.reviewsCount === 0 ? t('card.noReviews') : undefined}
          >
            <Star className={`w-4 h-4 ${entrepreneur.reviewsCount > 0 ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
            <span>{entrepreneur.reviewsCount > 0 ? entrepreneur.rating.toFixed(1) : '0.0'}</span>
            <span className="text-gray-400 font-normal">({entrepreneur.reviewsCount})</span>
          </div>
        )}
      </div>

      {/* Main Content Info */}
      <div id={`main-info-${entrepreneur.id}`} className="px-5 pb-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          {/* Unboxed Category Kicker */}
          <p className="text-xs font-semibold text-[#f45f44] tracking-wide">
            {translateCategory(entrepreneur.category)}
          </p>

          {/* Business Name & Owner */}
          <div>
            <h3 className="font-sans font-extrabold text-gray-900 text-lg leading-snug group-hover:text-[#f45f44] transition-colors">
              {entrepreneur.businessName}
            </h3>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              {t('card.by')} {entrepreneur.name}
            </p>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium pt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#f45f44] shrink-0" />
            <span className="truncate">{entrepreneur.location}</span>
          </div>

          {/* Business Pitch Description */}
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed pt-1">
            {entrepreneur.description}
          </p>
        </div>

        {/* Action Buttons Footer (44px accessible touch targets, single-line) */}
        <div id={`actions-footer-${entrepreneur.id}`} className="grid grid-cols-2 gap-2.5 pt-3 border-t border-gray-100">
          <a
            id={`btn-chat-${entrepreneur.id}`}
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition duration-200 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-white shrink-0" />
            <span>{t('card.chatWhatsapp')}</span>
          </a>

          <button
            id={`btn-details-${entrepreneur.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(entrepreneur.id);
            }}
            type="button"
            className="min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-[#faf0ec] bg-[#3d2c29] hover:bg-[#523d39] rounded-xl transition-all cursor-pointer whitespace-nowrap"
          >
            <span>{t('card.knowMore')}</span>
            <ArrowUpRight className="w-4 h-4 text-[#f45f44] shrink-0" />
          </button>
        </div>
      </div>
    </article>
  );
}
