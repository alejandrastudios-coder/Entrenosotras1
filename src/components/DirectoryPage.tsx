/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, SlidersHorizontal, Store, ShieldCheck, X, RefreshCw, ArrowLeft, Sparkles 
} from 'lucide-react';
import { Entrepreneur, CATEGORIES } from '../types';
import EntrepreneurCard from './EntrepreneurCard';
import { useLanguage } from '../i18n/LanguageContext';

interface DirectoryPageProps {
  entrepreneurs: Entrepreneur[];
  onOpenDetails: (id: string) => void;
  onAddBusinessClick: () => void;
  onBackToHome?: () => void;
}

export default function DirectoryPage({ 
  entrepreneurs, 
  onOpenDetails, 
  onAddBusinessClick,
  onBackToHome 
}: DirectoryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { t, translateCategory } = useLanguage();

  const availableCategories = React.useMemo(() => {
    const active = new Set(entrepreneurs.map(e => e.category));
    const ordered = CATEGORIES.filter(cat => cat === 'Todos' || active.has(cat));
    entrepreneurs.forEach(e => {
      if (!ordered.includes(e.category as typeof CATEGORIES[number])) {
        ordered.push(e.category as typeof CATEGORIES[number]);
      }
    });
    return ordered;
  }, [entrepreneurs]);

  const filteredEntrepreneurs = entrepreneurs.filter(e => {
    const catLower = e.category.toLowerCase();
    const selLower = selectedCategory.toLowerCase();

    const matchesCategory = 
      selectedCategory === 'Todos' || 
      e.category === selectedCategory ||
      catLower.includes(selLower) ||
      selLower.includes(catLower) ||
      (selectedCategory.includes('Impresi') && (
        catLower.includes('impresi') || 
        catLower.includes('personaliz') ||
        catLower.includes('print') ||
        catLower.includes('textil')
      )) ||
      (selectedCategory === 'Barbería' && (
        catLower.includes('barber') || 
        e.instagram.toLowerCase().includes('barber') ||
        e.businessName.toLowerCase().includes('barber') ||
        e.description.toLowerCase().includes('barber')
      )) ||
      (selectedCategory === 'Estilista & Estética' && (
        catLower.includes('estil') ||
        catLower.includes('peluquer') ||
        catLower.includes('estét')
      ));
    
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      e.name.toLowerCase().includes(query) ||
      e.businessName.toLowerCase().includes(query) ||
      e.category.toLowerCase().includes(query) ||
      e.location.toLowerCase().includes(query) ||
      e.description.toLowerCase().includes(query) ||
      e.products.some(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <div id="directory-page-view" className="w-full space-y-8 animate-fadeIn">
      
      {/* Navigation Breadcrumbs */}
      <nav id="directory-breadcrumbs" className="flex items-center justify-between text-xs text-gray-500 font-mono">
        <div className="flex items-center gap-2">
          {onBackToHome && (
            <button 
              onClick={onBackToHome}
              className="inline-flex items-center gap-1 text-[#f45f44] hover:underline font-sans font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> {t('nav.home')}
            </button>
          )}
          <span>/</span>
          <span className="text-[#3d2c29] font-bold">{t('directory.breadcrumbs')}</span>
        </div>

        <span className="bg-[#3d2c29] text-[#e9c8bc] px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
          {entrepreneurs.length} {t('directory.verifiedBusinesses')}
        </span>
      </nav>

      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-[#f45f44] bg-[#f45f44]/10">
          <Store className="w-3.5 h-3.5" />
          {t('directory.badge')}
        </span>
        <h1 className="font-sans font-extrabold text-2xl sm:text-4xl text-[#3d2c29] tracking-tight">
          {t('directory.title')}
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 font-light">
          {t('directory.subtitle')}
        </p>
      </div>

      {/* Search Bar & Category Controls */}
      <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-gray-400" />
            </span>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('directory.searchPlaceholder')}
              className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] focus:border-transparent transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                type="button"
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none shrink-0 select-none">
            <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0 hidden sm:block" />
            <div className="flex gap-2">
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  type="button"
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all uppercase tracking-wide cursor-pointer ${
                    selectedCategory === cat 
                      ? 'bg-[#3d2c29] text-[#e9c8bc] shadow-sm' 
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100/80 hover:text-gray-800'
                  }`}
                >
                  {translateCategory(cat)}
                </button>
              ))}
            </div>
          </div>

        </div>

        {searchQuery && (
          <div className="text-xs text-gray-500 font-medium">
            {t('directory.resultsFor')}: <span className="text-[#f45f44] font-bold">"{searchQuery}"</span> {t('directory.categoryIn')} {translateCategory(selectedCategory)}. {t('directory.showingCount', { count: filteredEntrepreneurs.length })}
          </div>
        )}
      </div>

      {/* Directory Cards Grid */}
      {filteredEntrepreneurs.length === 0 ? (
        <div className="p-16 border-2 border-dashed border-gray-100 rounded-3xl text-center max-w-xl mx-auto space-y-4 bg-white/50 select-none">
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <p className="font-sans font-bold text-gray-800 text-sm">{t('directory.noResultsTitle')}</p>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto leading-relaxed">
              {t('directory.noResultsDesc')}
            </p>
          </div>
          <button
            onClick={() => { setSelectedCategory('Todos'); setSearchQuery(''); }}
            type="button"
            className="px-4 py-2 rounded-full text-xs font-bold text-white bg-[#3d2c29] hover:bg-[#523d39] transition-all cursor-pointer"
          >
            {t('directory.resetFilters')}
          </button>
        </div>
      ) : (
        <div className={`grid gap-6 ${
          filteredEntrepreneurs.length <= 2 
            ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto' 
            : filteredEntrepreneurs.length === 3 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        }`}>
          {filteredEntrepreneurs.map((ent) => (
            <EntrepreneurCard 
              key={ent.id}
              entrepreneur={ent}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </div>
      )}

      {/* Bottom CTA Banner */}
      <div className="bg-[#faf0ec] border border-[#f8d7ce] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="font-sans font-bold text-lg text-[#3d2c29]">
            {t('directory.ctaTitle')}
          </h3>
          <p className="text-xs text-gray-600 font-light">
            {t('directory.ctaDesc')}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {onBackToHome && (
            <button
              type="button"
              onClick={() => {
                onBackToHome();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3 bg-[#3d2c29] hover:bg-[#523d39] text-[#e9c8bc] font-bold text-xs rounded-full shadow-sm transition whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4 text-[#f45f44]" />
              <span>{t('directory.backToHome')}</span>
            </button>
          )}
          <button
            onClick={onAddBusinessClick}
            className="px-6 py-3 bg-[#f45f44] hover:bg-[#ff6f55] text-white font-bold text-xs rounded-full shadow-md transition whitespace-nowrap cursor-pointer shrink-0"
          >
            {t('directory.addBusinessBtn')}
          </button>
        </div>
      </div>

    </div>
  );
}

