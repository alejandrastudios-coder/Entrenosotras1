/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Store, Tag, Calendar, Users, BookOpen, HeartHandshake, Phone, ArrowRight, Sparkles 
} from 'lucide-react';
import { ActiveTab } from './Navbar';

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

export default function HomepageDoorways({ onNavigate, totalEntrepreneursCount = 10 }: HomepageDoorwaysProps) {
  const portalCards = [
    {
      id: 'directory',
      tab: 'directory' as ActiveTab,
      badge: 'Buscador & Filtros Por Rubro',
      title: 'Directorio de Emprendedoras',
      subtitle: '',
      description: 'Encuentra especialistas de belleza, barberías, gastronomía, modas, asesorías legales y profesionales recomendadas por la comunidad.',
      image: 'https://i.ibb.co/VWHr1kQR/Create-image-for-website-2-K-202608032112.jpg',
      imagePos: 'object-[center_20%]',
      icon: <Store className="w-5 h-5 text-[#f45f44]" />,
      cta: 'Explorar Directorio Completo',
      tagColor: 'bg-[#f45f44] text-white',
      featured: true
    },
    {
      id: 'offers',
      tab: 'offers' as ActiveTab,
      badge: 'Descuentos & Fechas Especiales',
      title: 'Ofertas Relámpago de la Comunidad',
      subtitle: 'Promociones Exclusivas Directas',
      description: 'Aprovecha precios especiales y cupones relámpago con tiempo limitado directamente negociados con nuestras emprendedoras.',
      image: 'https://i.ibb.co/nqBL0q71/promociones.png',
      imagePos: 'object-[center_25%]',
      icon: <Tag className="w-5 h-5 text-amber-500" />,
      cta: 'Ver Ofertas Relámpago',
      tagColor: 'bg-amber-500 text-white',
      featured: true
    },
    {
      id: 'events',
      tab: 'events' as ActiveTab,
      badge: 'Encuentros & Ferias',
      title: 'Calendario de Eventos & Networking',
      subtitle: 'Presenciales y Capacitaciones Virtuales',
      description: 'Jornadas de networking, talleres empresariales en finanzas y marketing, y ferias de venta en Orlando, Kissimmee y Deltona.',
      image: 'https://i.ibb.co/tPJg1LwW/Generating-conference-webpage-image-2-K-202608032120.jpg',
      imagePos: 'object-[center_25%]',
      icon: <Calendar className="w-5 h-5 text-rose-500" />,
      cta: 'Ver Agenda de Eventos',
      tagColor: 'bg-rose-600 text-white',
      featured: false
    },
    {
      id: 'community',
      tab: 'community' as ActiveTab,
      badge: 'Nuestra Esencia',
      title: 'La Comunidad & Quiénes Somos',
      subtitle: 'Liderazgo, Misión y Beneficios',
      description: 'Conoce la historia detrás de Entre Nosotras, nuestra junta directiva, valores, misión y cómo sumarte como integrante activa.',
      image: 'https://i.ibb.co/tPFPspL3/Create-website-image-with-clothing-202608032114.jpg',
      imagePos: 'object-[center_25%]',
      icon: <Users className="w-5 h-5 text-[#f45f44]" />,
      cta: 'Conocer la Comunidad',
      tagColor: 'bg-[#3d2c29] text-[#e9c8bc]',
      featured: false
    },
    {
      id: 'blog',
      tab: 'blog' as ActiveTab,
      badge: 'Edición Digital',
      title: 'Blog Digital & Historias de Éxito',
      subtitle: 'Revista Comunitarias & Consejos',
      description: 'Artículos de estrategia, finanzas, bienestar y vivencias redactados por expertas de la red para impulsar tu crecimiento personal y laboral.',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800&h=500',
      imagePos: 'object-[center_25%]',
      icon: <BookOpen className="w-5 h-5 text-purple-600" />,
      cta: 'Leer el Blog Digital',
      tagColor: 'bg-purple-600 text-white',
      featured: false
    },
    {
      id: 'resources',
      tab: 'resources' as ActiveTab,
      badge: 'Red de Apoyo',
      title: 'Recursos Comunitarios & Apoyo',
      subtitle: 'Información Útil y Redes de Ayuda',
      description: 'Guía informativa de iglesias, centros de capacitación sin costo, donaciones y recursos verificados de apoyo a la mujer.',
      image: 'https://i.ibb.co/XfkWN9Qq/Create-image-for-website-2-K-202608032113.jpg',
      imagePos: 'object-[center_25%]',
      icon: <HeartHandshake className="w-5 h-5 text-emerald-600" />,
      cta: 'Ir a Recursos Comunitarios',
      tagColor: 'bg-emerald-700 text-white',
      featured: false
    },
    {
      id: 'contact',
      tab: 'contact' as ActiveTab,
      badge: 'Atención Directa',
      title: 'Contacto & Atención Personalizada',
      subtitle: 'Comúnicante con la Directiva',
      description: 'Canales directos de WhatsApp, correo y teléfonos de atención para resolver tus inquietudes o registrar tu negocio paso a paso.',
      image: 'https://i.ibb.co/gbcbpk3Q/Two-women-changing-clothes-setting-202608032158.jpg',
      imagePos: 'object-[center_20%]',
      icon: <Phone className="w-5 h-5 text-blue-600" />,
      cta: 'Contactar a la Directiva',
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
          Portal Web Interactivo
        </span>
        <h2 className="font-sans font-black text-2xl sm:text-4xl text-[#3d2c29] tracking-tight">
          Explora las Secciones de la Comunidad
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
          Haz clic en cualquiera de las siguientes tarjetas para acceder directamente a la sección correspondiente con su información detallada, filtros y canales.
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
              <FastImage 
                src={card.image} 
                alt={card.title} 
                isEager={true}
                className={`w-full h-full object-cover ${card.imagePos} group-hover:scale-105 transition-transform duration-500`}
              />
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

