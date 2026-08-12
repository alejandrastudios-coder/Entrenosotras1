/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft, Calendar, Sparkles } from 'lucide-react';
import EventsSection from './EventsSection';

interface EventsPageProps {
  onBackToHome?: () => void;
  onOpenEntrepreneurProfile?: (profileId: string) => void;
}

export default function EventsPage({ onBackToHome, onOpenEntrepreneurProfile }: EventsPageProps) {
  return (
    <div id="events-page-view" className="w-full space-y-8 animate-fadeIn">
      
      {/* Breadcrumbs */}
      <nav id="events-breadcrumbs" className="flex items-center justify-between text-xs text-[#3d2c29] font-mono">
        <div className="flex items-center gap-2">
          {onBackToHome && (
            <button 
              onClick={onBackToHome}
              className="inline-flex items-center gap-1 text-[#f45f44] hover:underline font-sans font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Inicio
            </button>
          )}
          <span>/</span>
          <span className="text-[#3d2c29] font-bold">Agenda de Eventos</span>
        </div>

        <span className="bg-[#3d2c29] text-[#e9c8bc] px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
          Networking & Ferias
        </span>
      </nav>

      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-[#f45f44] bg-[#f45f44]/10">
          <Calendar className="w-3.5 h-3.5" />
          Encuentros & Capacitación
        </span>
        <h1 className="font-sans font-extrabold text-2xl sm:text-4xl text-[#3d2c29] tracking-tight">
          Calendario de Eventos & Networking
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 font-light">
          Participa en nuestras jornadas presenciales en la Florida Central y webinars virtuales de capacitación en finanzas, marketing y negocios.
        </p>
      </div>

      {/* Full Events Section */}
      <EventsSection onOpenEntrepreneurProfile={onOpenEntrepreneurProfile} />

      {/* Bottom Navigation Bar */}
      {onBackToHome && (
        <div className="pt-6 border-t border-gray-200 flex justify-center">
          <button
            type="button"
            onClick={() => {
              onBackToHome();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#3d2c29] hover:bg-[#523d39] text-[#e9c8bc] font-sans font-bold text-xs sm:text-sm shadow-md transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#f45f44]" />
            <span>Regresar al Inicio / Portal Principal</span>
          </button>
        </div>
      )}

    </div>
  );
}
