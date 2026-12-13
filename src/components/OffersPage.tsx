/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, Percent } from 'lucide-react';
import SpecialOffersSection from './SpecialOffersSection';
import { useLanguage } from '../i18n/LanguageContext';

interface OffersPageProps {
  onBackToHome?: () => void;
}

export default function OffersPage({ onBackToHome }: OffersPageProps) {
  const { t } = useLanguage();

  return (
    <div id="offers-page-view" className="w-full space-y-8 animate-fadeIn">

      {/* Breadcrumbs */}
      <nav id="offers-breadcrumbs" className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-2">
          {onBackToHome && (
            <button
              onClick={onBackToHome}
              type="button"
              className="inline-flex items-center gap-1.5 text-[#f45f44] hover:underline font-sans font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('nav.home')}</span>
            </button>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-[#3d2c29] font-semibold">{t('offers.breadcrumbs')}</span>
        </div>

        <span className="text-xs font-semibold text-[#f45f44] hidden sm:inline">
          {t('offers.badge')}
        </span>
      </nav>

      {/* Clean Page Header */}
      <header className="text-center max-w-2xl mx-auto space-y-3 px-2">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#f45f44]">
          <Percent className="w-3.5 h-3.5" />
          <span>{t('offers.headerBadge')}</span>
        </p>
        <h1 className="font-sans font-extrabold text-2xl sm:text-4xl text-[#3d2c29] tracking-tight leading-tight">
          {t('offers.title')}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          {t('offers.subtitle')}
        </p>
      </header>

      {/* Full Special Offers Section */}
      <SpecialOffersSection />

      {/* Bottom Navigation Bar */}
      {onBackToHome && (
        <div className="pt-4 border-t border-gray-200/80 flex justify-center">
          <button
            type="button"
            onClick={() => {
              onBackToHome();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#3d2c29] hover:bg-[#523d39] text-[#f5ddd3] font-sans font-bold text-xs sm:text-sm shadow-sm transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#f45f44]" />
            <span>{t('offers.backToHome')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
