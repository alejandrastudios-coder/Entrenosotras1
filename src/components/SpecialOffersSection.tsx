/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Flame, MessageCircle, Gift, Zap, HeartHandshake, Smartphone, Calendar } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function SpecialOffersSection() {
  const [activeTab, setActiveTab] = useState<'flash' | 'seasonal'>('flash');
  const { t } = useLanguage();

  return (
    <section
      id="special-offers-section"
      className="bg-white rounded-3xl border border-gray-200/80 p-5 sm:p-8 shadow-sm space-y-6"
    >
      {/* Top Toolbar: Clear Summary + Accessible Segmented Tabs */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#f45f44]">
            {t('offers.uniqueOpportunities')}
          </p>
          <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-[#3d2c29] tracking-tight">
            {t('offers.showcaseTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl leading-relaxed">
            {t('offers.showcaseSubtitle')}
          </p>
        </div>

        <div className="flex bg-[#faf8f6] p-1.5 rounded-2xl border border-gray-200/80 w-full md:w-auto shrink-0 select-none gap-1">
          <button
            id="offer-tab-flash"
            type="button"
            onClick={() => setActiveTab('flash')}
            className={`min-h-[44px] flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'flash'
                ? 'bg-[#f45f44] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Flame className="w-4 h-4 shrink-0" />
            <span>{t('offers.tabFlash')}</span>
          </button>
          <button
            id="offer-tab-seasonal"
            type="button"
            onClick={() => setActiveTab('seasonal')}
            className={`min-h-[44px] flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'seasonal'
                ? 'bg-[#3d2c29] text-[#f5ddd3] shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Gift className="w-4 h-4 text-[#f45f44] shrink-0" />
            <span>{t('offers.tabSeasonal')}</span>
          </button>
        </div>
      </div>

      {activeTab === 'flash' ? (
        <div id="flash-deals-tab-container" className="space-y-6">
          <div className="p-6 sm:p-10 bg-[#faf8f6] border border-gray-200/80 rounded-2xl space-y-6 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-12 h-12 bg-[#3d2c29] rounded-2xl flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6 text-[#f45f44]" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#f45f44]">
                  {t('offers.waitingBadge')}
                </p>
                <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-[#3d2c29] leading-snug">
                  {t('offers.waitingTitle')}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {t('offers.waitingDesc')}
            </p>

            {/* Readable Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 sm:p-5 bg-white rounded-2xl border border-gray-200/80 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#f45f44] flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#3d2c29]">{t('offers.feature1Title')}</h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('offers.feature1Desc')}</p>
              </div>

              <div className="p-4 sm:p-5 bg-white rounded-2xl border border-gray-200/80 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#3d2c29]">{t('offers.feature2Title')}</h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('offers.feature2Desc')}</p>
              </div>

              <div className="p-4 sm:p-5 bg-white rounded-2xl border border-gray-200/80 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Smartphone className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#3d2c29]">{t('offers.feature3Title')}</h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{t('offers.feature3Desc')}</p>
              </div>
            </div>

            {/* Clear Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('seasonal')}
                className="min-h-[44px] px-5 py-2.5 bg-[#3d2c29] hover:bg-[#523d39] text-[#f5ddd3] text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Gift className="w-4 h-4 text-[#f45f44] shrink-0" />
                <span>{t('offers.viewSeasonalBtn')}</span>
              </button>

              <a
                href="https://wa.me/14072181294?text=¡Hola!%20Me%20gustaría%20consultar%20sobre%20las%20próximas%20promociones%20relámpago."
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-white shrink-0" />
                <span>{t('offers.inquireWhatsapp')}</span>
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div id="seasonal-campaigns-tab-container" className="space-y-6">
          <div className="p-6 sm:p-10 bg-[#faf8f6] border border-gray-200/80 rounded-2xl space-y-6 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-12 h-12 bg-[#3d2c29] rounded-2xl flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 text-[#f45f44]" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                  {t('offers.seasonalBadge')}
                </p>
                <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-[#3d2c29] leading-snug">
                  {t('offers.seasonalTitle')}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {t('offers.seasonalDesc')}
            </p>

            {/* Seasonal Campaign Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="p-4 bg-white rounded-2xl border border-gray-200/80 flex items-center gap-3">
                <span className="text-2xl shrink-0" aria-hidden="true">🌸</span>
                <p className="text-xs sm:text-sm font-bold text-[#3d2c29]">{t('offers.mothersDay')}</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-gray-200/80 flex items-center gap-3">
                <span className="text-2xl shrink-0" aria-hidden="true">🦃</span>
                <p className="text-xs sm:text-sm font-bold text-[#3d2c29]">{t('offers.thanksgiving')}</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-gray-200/80 flex items-center gap-3">
                <span className="text-2xl shrink-0" aria-hidden="true">🎄</span>
                <p className="text-xs sm:text-sm font-bold text-[#3d2c29]">{t('offers.christmas')}</p>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-gray-200/80 flex items-center gap-3">
                <span className="text-2xl shrink-0" aria-hidden="true">💝</span>
                <p className="text-xs sm:text-sm font-bold text-[#3d2c29]">{t('offers.valentines')}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('flash')}
                className="min-h-[44px] px-5 py-2.5 bg-[#3d2c29] hover:bg-[#523d39] text-[#f5ddd3] text-xs sm:text-sm font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Flame className="w-4 h-4 text-[#f45f44] shrink-0" />
                <span>{t('offers.viewActiveFlash')}</span>
              </button>

              <a
                href="https://wa.me/14072181294?text=¡Hola!%20Me%20gustaría%20consultar%20sobre%20las%20próximas%20promociones%20para%20Fechas%20Especiales."
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-white shrink-0" />
                <span>{t('offers.inquireWhatsapp')}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
