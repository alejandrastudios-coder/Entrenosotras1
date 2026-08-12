/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Flame, Sparkles, MessageCircle, Percent, Gift } from 'lucide-react';
import { SPECIAL_OFFERS } from '../offersData';
import { INITIAL_ENTREPRENEURS } from '../data';

export default function SpecialOffersSection() {
  const [activeTab, setActiveTab] = useState<'flash' | 'seasonal'>('flash');
  
  const filteredOffers = SPECIAL_OFFERS.filter((off) => off.offerType === 'flash');

  return (
    <section 
      id="special-offers-section" 
      className="bg-white rounded-3xl border border-orange-100/60 p-6 md:p-8 shadow-md mb-10 overflow-hidden relative"
    >
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/20 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-50/40 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Section Header */}
      <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase text-amber-700 bg-amber-50 tracking-wider">
            <Percent className="w-3.5 h-3.5 text-[#f45f44]" />
            Oportunidades Únicas
          </span>
          <h2 className="font-sans font-extrabold text-2xl text-gray-900 tracking-tight mt-1">
            Vitrina de Ofertas de la Comunidad
          </h2>
          <p className="text-xs text-gray-500 max-w-xl">
            Descubrí promociones exclusivas con stock limitado o cupones diseñados directamente por nuestras emprendedoras.
          </p>
        </div>

        {/* Action Toggle Switch */}
        <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100 max-sm:w-full shrink-0 select-none">
          <button
            id="offer-tab-flash"
            type="button"
            onClick={() => setActiveTab('flash')}
            className={`flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-extrabold rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'flash'
                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            Relámpago
          </button>
          <button
            id="offer-tab-seasonal"
            type="button"
            onClick={() => setActiveTab('seasonal')}
            className={`flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-extrabold rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'seasonal'
                ? 'bg-[#3d2c29] text-[#e9c8bc] shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <Gift className="w-3.5 h-3.5 text-[#f45f44]" />
            Fechas Especiales
          </button>
        </div>
      </div>

      {activeTab === 'flash' ? (
        /* LIGHTNING FLASH DEALS HUB - WAITING STATE */
        <div id="flash-deals-tab-container" className="space-y-6">
          <div className="p-8 sm:p-12 bg-gradient-to-br from-[#fcf8f6] via-white to-orange-50/40 border border-orange-200/70 rounded-3xl text-center space-y-6 max-w-2xl mx-auto shadow-xs">
            
            <div className="w-16 h-16 bg-[#3d2c29] text-[#e9c8bc] rounded-3xl flex items-center justify-center mx-auto shadow-md">
              <Flame className="w-8 h-8 text-[#f45f44] animate-pulse" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-orange-900 bg-orange-100/80 border border-orange-200">
                Próximamente • Ofertas Sorpresa
              </span>
              <h3 className="font-sans font-black text-2xl sm:text-3xl text-[#3d2c29] leading-tight">
                En espera de promociones relámpago
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                Actualmente no hay ofertas relámpago activas en este momento. Te invitamos a estar atenta, ya que nuestras emprendedoras publicarán nuevas promociones sorpresa con tiempo y cupos limitados muy pronto.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left pt-2">
              <div className="p-3 bg-white rounded-xl border border-gray-100 text-center space-y-1 shadow-2xs">
                <span className="text-xl">⚡</span>
                <p className="text-[11px] font-bold text-gray-800">Descuentos Relámpago</p>
                <p className="text-[9px] text-gray-500">Stock y tiempo limitado</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-100 text-center space-y-1 shadow-2xs">
                <span className="text-xl">🤝</span>
                <p className="text-[11px] font-bold text-gray-800">Trato Directo</p>
                <p className="text-[9px] text-gray-500">Sin comisiones adicionales</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-100 text-center space-y-1 shadow-2xs">
                <span className="text-xl">📲</span>
                <p className="text-[11px] font-bold text-gray-800">Reserva por WhatsApp</p>
                <p className="text-[9px] text-gray-500">Contacto instantáneo</p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('seasonal')}
                className="px-6 py-3 bg-[#3d2c29] hover:bg-[#523d39] text-[#e9c8bc] text-xs font-bold rounded-xl shadow-md transition cursor-pointer flex items-center gap-2"
              >
                <Gift className="w-4 h-4 text-[#f45f44]" />
                <span>Ver Fechas Especiales</span>
              </button>

              <a
                href="https://wa.me/14072181294?text=¡Hola!%20Me%20gustaría%20consultar%20sobre%20las%20próximas%20promociones%20relámpago."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      ) : (
        /* PROGRAMMED HOLIDAYS & SPECIAL DATES - EXPECTATION / COMING SOON BANNER */
        <div id="seasonal-campaigns-tab-container" className="space-y-6">
          <div className="p-8 sm:p-12 bg-gradient-to-br from-[#fcf8f6] via-white to-orange-50/40 border border-orange-200/70 rounded-3xl text-center space-y-6 max-w-2xl mx-auto shadow-xs">
            
            <div className="w-16 h-16 bg-[#3d2c29] text-[#e9c8bc] rounded-3xl flex items-center justify-center mx-auto shadow-md">
              <Gift className="w-8 h-8 text-[#f45f44] animate-bounce" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-amber-900 bg-amber-100/80 border border-amber-200">
                Próximamente • Campañas Especiales
              </span>
              <h3 className="font-sans font-black text-2xl sm:text-3xl text-[#3d2c29] leading-tight">
                Preparando Próximas Promociones de Fechas Especiales
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                Actualmente no tenemos campañas festivas abiertas. Te invitamos a regresar muy pronto a revisar esta sección donde publicaremos cupones, regalos y paquetes exclusivos para fechas célebres.
              </p>
            </div>

            {/* Seasonal preview badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left pt-2">
              <div className="p-3 bg-white rounded-xl border border-gray-100 text-center space-y-1 shadow-2xs">
                <span className="text-xl">🌸</span>
                <p className="text-[10px] font-bold text-gray-800">Día de la Madre</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-100 text-center space-y-1 shadow-2xs">
                <span className="text-xl">🦃</span>
                <p className="text-[10px] font-bold text-gray-800">Acción de Gracias</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-100 text-center space-y-1 shadow-2xs">
                <span className="text-xl">🎄</span>
                <p className="text-[10px] font-bold text-gray-800">Especial Navidad</p>
              </div>
              <div className="p-3 bg-white rounded-xl border border-gray-100 text-center space-y-1 shadow-2xs">
                <span className="text-xl">💝</span>
                <p className="text-[10px] font-bold text-gray-800">San Valentín</p>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('flash')}
                className="px-6 py-3 bg-[#3d2c29] hover:bg-[#523d39] text-[#e9c8bc] text-xs font-bold rounded-xl shadow-md transition cursor-pointer flex items-center gap-2"
              >
                <Flame className="w-4 h-4 text-[#f45f44]" />
                <span>Ver Ofertas Relámpago Activas</span>
              </button>

              <a
                href="https://wa.me/14072181294?text=¡Hola!%20Me%20gustaría%20consultar%20sobre%20las%20próximas%20promociones%20para%20Fechas%20Especiales."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
