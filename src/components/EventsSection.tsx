/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, Clock, MapPin, Users, Video, MessageCircle, 
  ArrowUpRight, Sparkles, CheckCircle2, Play, Image as ImageIcon,
  ChevronRight, ChevronLeft, Maximize2, Filter, X, Award, ArrowLeft, Share2
} from 'lucide-react';
import { EventItem, INITIAL_EVENTS, getSortedAndProcessedEvents } from '../eventsData';

interface EventsSectionProps {
  onOpenEntrepreneurProfile?: (profileId: string) => void;
}

export default function EventsSection({ onOpenEntrepreneurProfile }: EventsSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'upcoming' | 'completed'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number | null>(null);

  const categories = ['Todos', 'Networking', 'Masterclass', 'Encuentro', 'Taller', 'Conferencia'];

  // Automatically process events chronologically and update expired status
  const processedEvents = getSortedAndProcessedEvents(INITIAL_EVENTS);

  // Filter processed events by tab and category
  const filteredEvents = processedEvents.filter((evt) => {
    const matchesTab = 
      activeTab === 'all' || 
      (activeTab === 'upcoming' && evt.status === 'upcoming') ||
      (activeTab === 'completed' && evt.status === 'completed');

    const matchesCategory = selectedCategory === 'Todos' || evt.category === selectedCategory;

    return matchesTab && matchesCategory;
  });

  const upcomingCount = processedEvents.filter(e => e.status === 'upcoming').length;
  const completedCount = processedEvents.filter(e => e.status === 'completed').length;

  const handleSelectEvent = (evt: EventItem) => {
    setSelectedEvent(evt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedEvent(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // IF AN EVENT IS SELECTED, RENDER A CLEAN DEDICATED PAGE VIEW (NO OVERLAPPING MODALS)
  if (selectedEvent) {
    return (
      <section id="dedicated-event-page" className="w-full max-w-5xl mx-auto my-6 space-y-8 animate-fadeIn">
        
        {/* Top Navigation Bar with Prominent "Volver" Button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-6 bg-white rounded-3xl border border-gray-200/90 shadow-sm">
          <button
            type="button"
            onClick={handleBackToList}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#3d2c29] hover:bg-[#523d39] text-[#e9c8bc] font-sans font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#f45f44]" />
            <span>Regresar a la Lista de Eventos</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
            <span className="text-[#f45f44] font-bold">Agenda</span>
            <span>/</span>
            <span className="text-[#3d2c29] font-bold truncate max-w-[220px] sm:max-w-xs">{selectedEvent.title}</span>
          </div>
        </div>

        {/* Dedicated Event Card Details */}
        <div className="bg-white rounded-3xl border border-gray-200/90 shadow-sm p-6 sm:p-10 space-y-8">
          
          {/* Header Badge & Category */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <span className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-extrabold uppercase tracking-wide bg-[#faf0ec] text-[#f45f44] border border-[#f8d7ce]">
              {selectedEvent.category}
            </span>

            {selectedEvent.status === 'upcoming' ? (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-mono font-black uppercase text-emerald-800 bg-emerald-50 border border-emerald-200 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Próximo Evento Confirmado
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-mono font-bold uppercase text-gray-700 bg-gray-100 border border-gray-200 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[#f45f44]" />
                Evento Realizado Con Éxito
              </span>
            )}
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-2">
            {selectedEvent.subtitle && (
              <p className="text-xs sm:text-sm font-mono font-extrabold text-[#f45f44] uppercase tracking-wider">
                {selectedEvent.subtitle}
              </p>
            )}
            <h1 className="font-sans font-extrabold text-2xl sm:text-4xl text-[#3d2c29] leading-tight">
              {selectedEvent.title}
            </h1>
          </div>

          {/* Metadata Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-[#faf8f6] rounded-2xl border border-gray-200/80 text-xs sm:text-sm text-gray-700">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white border border-gray-200 text-[#f45f44] shadow-xs">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-xs uppercase tracking-wider">Fecha</p>
                <p className="font-semibold text-[#3d2c29]">{selectedEvent.date}</p>
              </div>
            </div>

            {selectedEvent.time && (
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white border border-gray-200 text-[#f45f44] shadow-xs">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-xs uppercase tracking-wider">Horario</p>
                  <p className="font-semibold text-[#3d2c29]">{selectedEvent.time}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white border border-gray-200 text-[#f45f44] shadow-xs">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-xs uppercase tracking-wider">Lugar / Modalidad</p>
                <p className="font-semibold text-[#3d2c29]">{selectedEvent.location}</p>
              </div>
            </div>
          </div>

          {/* Description Text */}
          <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
            <h3 className="font-sans font-bold text-lg text-[#3d2c29] border-b border-gray-100 pb-2">
              Resumen & Detalles del Encuentro
            </h3>
            <p className="whitespace-pre-line text-gray-600">
              {selectedEvent.fullDetails || selectedEvent.description}
            </p>
          </div>

          {/* Videos Section */}
          {selectedEvent.videoUrls && selectedEvent.videoUrls.length > 0 ? (
            <div className="pt-6 border-t border-gray-100 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#f45f44] bg-[#faf0ec] px-3.5 py-1.5 rounded-xl w-fit border border-[#f8d7ce]">
                <Video className="w-4 h-4 text-[#f45f44]" />
                <span>Memorias en Video ({selectedEvent.videoUrls.length})</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {selectedEvent.videoUrls.map((vUrl, idx) => (
                  <div key={idx} className="space-y-2">
                    <p className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                      <Play className="w-3.5 h-3.5 text-[#f45f44] fill-current" />
                      <span>{idx === 0 ? 'Video 1: Resumen Oficial' : `Video ${idx + 1}: Momentos Destacados`}</span>
                    </p>
                    <div className="relative w-full rounded-2xl overflow-hidden bg-black shadow-lg border border-gray-800" style={{ paddingBottom: '140%' }}>
                      <iframe 
                        src={vUrl} 
                        frameBorder="0" 
                        allow="autoplay; fullscreen; picture-in-picture" 
                        referrerPolicy="strict-origin-when-cross-origin"
                        loading="lazy"
                        className="absolute top-0 left-0 w-full h-full"
                        title={`${selectedEvent.title} - Video ${idx + 1}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : selectedEvent.videoUrl ? (
            <div className="pt-6 border-t border-gray-100 space-y-3">
              <p className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-[#f45f44] fill-current" />
                <span>Video de la Experiencia</span>
              </p>
              <div className="relative w-full rounded-2xl overflow-hidden bg-black shadow-lg" style={{ paddingBottom: '56.25%' }}>
                <iframe 
                  src={selectedEvent.videoUrl} 
                  frameBorder="0" 
                  allow="autoplay; fullscreen; picture-in-picture" 
                  referrerPolicy="strict-origin-when-cross-origin"
                  loading="lazy"
                  className="absolute top-0 left-0 w-full h-full"
                  title={selectedEvent.title}
                />
              </div>
            </div>
          ) : null}

          {/* Photo Gallery Grid */}
          {selectedEvent.galleryImages && selectedEvent.galleryImages.length > 0 && (
            <div className="pt-8 border-t border-gray-100 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-bold text-lg text-[#3d2c29] flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-[#f45f44]" />
                  <span>Galería de Fotos Oficiales ({selectedEvent.galleryImages.length})</span>
                </h3>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-[#f45f44]" />
                  Haz clic en cualquier foto para ampliar en pantalla completa
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {selectedEvent.galleryImages.map((imgUrl, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveGalleryIdx(i)}
                    className="group relative h-60 sm:h-64 rounded-2xl overflow-hidden bg-gray-900 border border-gray-200/90 shadow-sm cursor-pointer hover:shadow-xl transition-all duration-300"
                  >
                    <img
                      src={imgUrl}
                      alt={`${selectedEvent.title} - Foto ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition" />
                    
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                        {i === 0 ? 'Flyer Oficial' : `Foto ${i}`}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f45f44] text-white text-xs font-bold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition">
                        <Maximize2 className="w-4 h-4" />
                        Ver Foto Completa
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBackToList}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-[#3d2c29] text-xs font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Regresar a la Lista</span>
            </button>

            <a
              href={`https://wa.me/14072181294?text=${encodeURIComponent(`Hola, quisiera más información sobre el evento: ${selectedEvent.title}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold transition shadow-md active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Consultar por WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Lightbox for High-Res Gallery Image Zoom & Navigation */}
        {selectedEvent.galleryImages && activeGalleryIdx !== null && (
          <div 
            onClick={() => setActiveGalleryIdx(null)}
            className="fixed inset-0 z-60 bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 animate-fadeIn"
          >
            {/* Top Bar */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="w-full max-w-5xl flex items-center justify-between text-white z-10 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/10 text-[#e9c8bc] border border-white/20">
                  Foto {activeGalleryIdx + 1} de {selectedEvent.galleryImages.length}
                </span>
                <span className="text-xs text-gray-300 hidden sm:inline font-medium">
                  {activeGalleryIdx === 0 ? 'Flyer Oficial del Evento' : `${selectedEvent.title} — Fotografía ${activeGalleryIdx}`}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveGalleryIdx(null)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                title="Cerrar (Esc)"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Image Container */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-auto"
            >
              {selectedEvent.galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveGalleryIdx((prev) => (prev !== null ? (prev === 0 ? selectedEvent.galleryImages!.length - 1 : prev - 1) : 0))}
                  className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-black/60 hover:bg-[#f45f44] text-white border border-white/20 shadow-xl transition cursor-pointer"
                  title="Foto Anterior"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              <img
                src={selectedEvent.galleryImages[activeGalleryIdx]}
                alt={`Fotografía ${activeGalleryIdx + 1} - ${selectedEvent.title}`}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[78vh] sm:max-h-[82vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              />

              {selectedEvent.galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveGalleryIdx((prev) => (prev !== null ? (prev === selectedEvent.galleryImages!.length - 1 ? 0 : prev + 1) : 0))}
                  className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-black/60 hover:bg-[#f45f44] text-white border border-white/20 shadow-xl transition cursor-pointer"
                  title="Siguiente Foto"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Bottom Thumbnails Navigation */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="w-full max-w-2xl flex items-center justify-center gap-2 pt-2 z-10 overflow-x-auto"
            >
              {selectedEvent.galleryImages.map((tImg, tIdx) => (
                <button
                  key={tIdx}
                  type="button"
                  onClick={() => setActiveGalleryIdx(tIdx)}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                    activeGalleryIdx === tIdx ? 'border-[#f45f44] scale-105 shadow-lg' : 'border-white/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={tImg} 
                    alt={`Thumbnail ${tIdx + 1}`} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center" 
                  />
                </button>
              ))}
            </div>
          </div>
        )}

      </section>
    );
  }

  // DEFAULT VIEW: LIST OF EVENTS
  return (
    <section id="community-events-section" className="w-full my-8 space-y-8 scroll-mt-20">
      
      {/* Header Banner */}
      <div className="max-w-4xl mx-auto text-center space-y-3 px-2 sm:px-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-mono font-black uppercase tracking-widest text-[#f45f44] bg-[#faf0ec] border border-[#f8d7ce]">
          <Calendar className="w-3.5 h-3.5 text-[#f45f44]" />
          Agenda & Encuentros de la Comunidad
        </span>
        <h2 className="font-sans font-extrabold text-2xl sm:text-4xl text-[#3d2c29] tracking-tight">
          Eventos & Experiencias Élite
        </h2>
        <p className="text-xs sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
          Conecta en persona y de forma virtual. Capacitaciones estratégicas, talleres de liderazgo y encuentros de networking diseñados para hacer crecer tu emprendimiento.
        </p>
      </div>

      {/* Control Tabs & Filter Pills */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-2 sm:p-2.5 rounded-2xl border border-gray-200/80 shadow-xs">
          
          {/* Main Status Tabs */}
          <div className="flex items-center gap-1.5 bg-gray-100/80 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'all' 
                  ? 'bg-[#3d2c29] text-white shadow-xs' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Todos ({processedEvents.length})
            </button>
            
            <button
              type="button"
              onClick={() => setActiveTab('upcoming')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'upcoming' 
                  ? 'bg-[#3d2c29] text-white shadow-xs' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              Próximos ({upcomingCount})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('completed')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'completed' 
                  ? 'bg-[#3d2c29] text-white shadow-xs' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#e9c8bc] shrink-0" />
              Realizados ({completedCount})
            </button>
          </div>

          {/* Sub-category pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none px-1">
            <Filter className="w-3.5 h-3.5 text-gray-400 shrink-0 hidden md:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#faf0ec] text-[#f45f44] border border-[#f8d7ce]'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          activeTab === 'upcoming' ? (
            <div className="text-center py-12 px-6 bg-white rounded-3xl border border-[#f8d7ce] max-w-2xl mx-auto space-y-4 shadow-sm animate-fadeIn">
              <div className="w-14 h-14 bg-[#faf0ec] text-[#f45f44] rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-[#f45f44] bg-[#faf0ec]">
                  Próximamente · En Preparación
                </span>
                <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-[#3d2c29]">
                  ¡Nuevas Experiencias & Encuentros en Camino!
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light max-w-lg mx-auto">
                  Por el momento no hay eventos agendados para este rango. Estamos organizando nuevas jornadas de networking y talleres.
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('completed')}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-[#3d2c29] bg-gray-100 rounded-xl hover:bg-gray-200 transition cursor-pointer"
                >
                  Ver Eventos Realizados ({completedCount})
                </button>

                <a
                  href="https://wa.me/14072181294?text=Hola%2C%20quisiera%20recibir%20notificaciones%20sobre%20los%20pr%C3%B3ximos%20eventos%20de%20Entre%20Nosotras"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-green-600 rounded-xl hover:bg-green-700 transition shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Notificarme por WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 px-4 bg-white rounded-3xl border border-gray-100 max-w-md mx-auto space-y-3">
              <Calendar className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="font-bold text-gray-700 text-sm">No hay eventos en esta categoría</p>
              <p className="text-xs text-gray-500">Intenta seleccionar otro filtro o ver todos los eventos.</p>
              <button
                type="button"
                onClick={() => { setActiveTab('all'); setSelectedCategory('Todos'); }}
                className="px-4 py-2 text-xs font-bold text-white bg-[#3d2c29] rounded-xl hover:bg-[#523d39] transition cursor-pointer"
              >
                Ver todos los eventos
              </button>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filteredEvents.map((evt) => (
              <div 
                key={evt.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/90 shadow-xs hover:shadow-md hover:border-[#f8d7ce] transition-all flex flex-col group"
              >
                {/* Media Header */}
                <div className="relative w-full h-52 sm:h-64 bg-gray-900 overflow-hidden shrink-0">
                  <img 
                    src={evt.image} 
                    alt={evt.title} 
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${evt.imagePos || 'object-[center_20%]'} group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-wide bg-[#3d2c29]/90 backdrop-blur-md text-[#e9c8bc] border border-white/20 shadow-xs">
                      {evt.category}
                    </span>

                    {evt.status === 'upcoming' ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase text-emerald-300 bg-emerald-950/80 backdrop-blur-md border border-emerald-500/30 shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Próximo Evento
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase text-gray-200 bg-black/60 backdrop-blur-md border border-white/20 shadow-xs">
                        <CheckCircle2 className="w-3 h-3 text-[#e9c8bc]" />
                        Realizado
                      </span>
                    )}
                  </div>

                  {/* Video indicator badge if has video */}
                  {(evt.videoUrl || (evt.videoUrls && evt.videoUrls.length > 0)) && (
                    <div className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#f45f44] text-white text-[11px] font-bold shadow-md">
                      <Play className="w-3 h-3 fill-current" />
                      Videos Disponibles
                    </div>
                  )}

                  {/* Date Badge on Bottom Left */}
                  <div className="absolute bottom-3 left-3 z-10 text-white space-y-0.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-extrabold text-[#e9c8bc] bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md">
                      <Calendar className="w-3.5 h-3.5 text-[#f45f44]" />
                      {evt.date}
                    </div>
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {evt.subtitle && (
                      <p className="text-[11px] font-mono font-bold text-[#f45f44] uppercase tracking-wider">
                        {evt.subtitle}
                      </p>
                    )}
                    <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#3d2c29] group-hover:text-[#f45f44] transition-colors leading-snug">
                      {evt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal line-clamp-3">
                      {evt.description}
                    </p>
                  </div>

                  {/* Meta details list */}
                  <div className="pt-2 border-t border-gray-100 text-xs text-gray-500 space-y-1.5 font-medium">
                    {evt.time && (
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#f45f44] shrink-0" />
                        <span>{evt.time}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#f45f44] shrink-0" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                    {evt.attendeesCount && (
                      <div className="flex items-center gap-2 text-gray-400 text-[11px]">
                        <Users className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span>{evt.attendeesCount}+ Asistentes participando</span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectEvent(evt)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3d2c29] hover:text-[#f45f44] transition cursor-pointer"
                    >
                      <span>Ver Detalles</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {evt.status === 'upcoming' && evt.rsvpWaLink ? (
                      <a
                        href={evt.rsvpWaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold transition shadow-xs active:scale-95 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Reservar Cupo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSelectEvent(evt)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3d2c29] hover:bg-[#523d39] text-[#e9c8bc] text-xs font-bold transition cursor-pointer"
                      >
                        {evt.videoUrl || (evt.videoUrls && evt.videoUrls.length > 0) ? (
                          <Video className="w-3.5 h-3.5 text-[#f45f44]" />
                        ) : (
                          <ImageIcon className="w-3.5 h-3.5 text-[#e9c8bc]" />
                        )}
                        <span>Ver Resumen Completo</span>
                      </button>
                    )}
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </section>
  );
}

