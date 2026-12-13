/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/types';

interface LanguageSelectorProps {
  variant?: 'header' | 'mobile' | 'footer';
  className?: string;
}

export default function LanguageSelector({ variant = 'header', className = '' }: LanguageSelectorProps) {
  const { language, setLanguage, currentOption, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  if (variant === 'mobile') {
    return (
      <div id="language-selector-mobile" className={`space-y-2 ${className}`}>
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-[#e9c8bc]">
          <Globe className="w-3.5 h-3.5 text-[#f45f44]" />
          <span>Language / Idioma</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {availableLanguages.map((opt) => {
            const isSelected = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLanguage(opt.code)}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#f45f44] text-white font-bold shadow-xs'
                    : 'bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-base leading-none">{opt.flag}</span>
                  <span className="truncate">{opt.nativeName}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      {/* Minimalist Flag Button */}
      <button
        id="btn-language-selector"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Select Language"
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border border-white/20 bg-black/20 hover:bg-black/35 text-[#e9c8bc] hover:text-white cursor-pointer shadow-xs focus:outline-none focus:ring-1 focus:ring-[#f45f44]"
      >
        <span className="text-sm leading-none">{currentOption.flag}</span>
        <span className="font-mono text-[11px] font-bold tracking-wider">{currentOption.short}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-gray-300 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-white' : ''
          }`}
        />
      </button>

      {/* Dropdown Popover */}
      {isOpen && (
        <div
          id="language-dropdown-menu"
          role="menu"
          className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#2e1f1c] text-white border border-white/15 shadow-2xl z-50 overflow-hidden py-1.5 backdrop-blur-md animate-fadeIn"
        >
          <div className="px-3 py-1.5 border-b border-white/10 flex items-center justify-between text-[10px] font-mono text-gray-400 uppercase tracking-wider">
            <span>Language</span>
            <span className="text-[#f45f44] font-bold">6 Options</span>
          </div>

          <div className="max-h-60 overflow-y-auto py-1">
            {availableLanguages.map((opt) => {
              const isSelected = opt.code === language;
              return (
                <button
                  key={opt.code}
                  role="menuitem"
                  type="button"
                  onClick={() => handleSelect(opt.code)}
                  className={`w-full flex items-center justify-between px-3.5 py-2 text-xs transition text-left cursor-pointer ${
                    isSelected
                      ? 'bg-[#f45f44]/20 text-[#f45f44] font-bold border-l-2 border-[#f45f44]'
                      : 'text-gray-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-base leading-none">{opt.flag}</span>
                    <span className="font-medium text-[13px]">{opt.nativeName}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] uppercase text-gray-400">
                      {opt.short}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#f45f44] shrink-0" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
