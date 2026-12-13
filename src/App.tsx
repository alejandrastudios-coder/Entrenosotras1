/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, SlidersHorizontal, Store, Sparkles, ArrowRight, X, ShieldCheck
} from 'lucide-react';
import Navbar, { ActiveTab } from './components/Navbar';
import EntrepreneurCard from './components/EntrepreneurCard';
import ProfileDetails from './components/ProfileDetails';
import AddProfileModal from './components/AddProfileModal';
import SpecialOffersSection from './components/SpecialOffersSection';
import HomepageDoorways from './components/HomepageDoorways';
import DirectoryPage from './components/DirectoryPage';
import CommunityPage from './components/CommunityPage';
import OffersPage from './components/OffersPage';
import EventsPage from './components/EventsPage';
import BlogSection from './components/BlogSection';
import CommunityResourcesSection from './components/CommunityResourcesSection';
import ContactPage from './components/ContactPage';
import { INITIAL_ENTREPRENEURS } from './data';
import { Entrepreneur, Review, CATEGORIES } from './types';
import { useLanguage } from './i18n/LanguageContext';
import { LOCAL_IMAGES } from './assets/localImages';
import {
  unlockWelcomeAudio,
  startSiteWelcomeAudio,
  COMMUNITY_WELCOME_TEXT,
} from './utils/welcomeSound';

export default function App() {
  const { t } = useLanguage();
  // Navigation View State
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedBlogArticleId, setSelectedBlogArticleId] = useState<string | null>(null);

  // Directory State with LocalStorage persistence & cleanup for fresh review records
  const [entrepreneurs, setEntrepreneurs] = useState<Entrepreneur[]>(() => {
    try {
      const saved = localStorage.getItem('entre_nosotras_profiles_v4') || localStorage.getItem('entre_nosotras_profiles');
      if (saved) {
        const parsed: Entrepreneur[] = JSON.parse(saved);
        const cleaned = parsed.filter(e => 
          e.name !== '1' && 
          e.businessName !== '1' && 
          e.id !== '1' &&
          e.id !== 'norely-perez' &&
          !e.id.startsWith('pending-') &&
          !e.isPendingConfirm &&
          e.name !== 'Espacio Reservado' &&
          !e.name.toLowerCase().includes('norely') &&
          !e.businessName.toLowerCase().includes('norely') &&
          !e.name.toLowerCase().includes('1 de barberia') &&
          !e.businessName.toLowerCase().includes('1 de barberia')
        ).map(e => {
          // Filter out any legacy dummy reviews and migrate broken i.ibb.co image URLs
          const actualReviews = (e.reviews || []).filter(r => !['r-am-1', 'r-am-2', 'r-lp-1', 'r-lp-2', 'r-lp-3'].includes(r.id));
          const totalRating = actualReviews.reduce((sum, r) => sum + r.rating, 0);
          const average = actualReviews.length > 0 ? Number((totalRating / actualReviews.length).toFixed(1)) : 0;
          const freshTemplate = INITIAL_ENTREPRENEURS.find(init => init.id === e.id);
          const needsImageRefresh =
            e.avatar?.includes('ibb.co') ||
            e.coverImage?.includes('ibb.co') ||
            (e.products || []).some(p =>
              p.image?.includes('ibb.co') ||
              p.beforeImage?.includes('ibb.co') ||
              p.afterImage?.includes('ibb.co')
            );
          return {
            ...e,
            ...(freshTemplate ? {
              welcomeTitle: freshTemplate.welcomeTitle,
              welcomeQuote: freshTemplate.welcomeQuote,
              soundTheme: freshTemplate.soundTheme,
            } : {}),
            ...(freshTemplate && e.id === 'alejandra-mendez' ? {
              businessName: freshTemplate.businessName,
              avatar: freshTemplate.avatar,
              avatarPos: freshTemplate.avatarPos,
            } : {}),
            ...(freshTemplate && e.id === 'jeanycake' ? {
              slogan: freshTemplate.slogan,
              catalogUrl: freshTemplate.catalogUrl,
              galleryImages: freshTemplate.galleryImages,
            } : {}),
            ...(freshTemplate && e.id === 'aromystic' ? {
              slogan: freshTemplate.slogan,
              avatar: freshTemplate.avatar,
              avatarPos: freshTemplate.avatarPos,
              coverImage: freshTemplate.coverImage,
              products: freshTemplate.products,
              galleryImages: freshTemplate.galleryImages,
            } : {}),
            ...(freshTemplate && e.id === 'metodo-rise' ? {
              slogan: freshTemplate.slogan,
              avatar: freshTemplate.avatar,
              avatarPos: freshTemplate.avatarPos,
              description: freshTemplate.description,
              fullBio: freshTemplate.fullBio,
              location: freshTemplate.location,
              externalLinks: freshTemplate.externalLinks,
              products: freshTemplate.products,
              faqs: freshTemplate.faqs,
            } : {}),
            ...(needsImageRefresh && freshTemplate ? {
              avatar: freshTemplate.avatar,
              coverImage: freshTemplate.coverImage,
              products: freshTemplate.products,
            } : {}),
            reviews: actualReviews,
            reviewsCount: actualReviews.length,
            rating: average
          };
        });

        // Ensure community members are present in saved state
        ['lulu-print', 'jeanycake', 'aromystic', 'metodo-rise'].forEach((memberId) => {
          if (!cleaned.some(e => e.id === memberId)) {
            const member = INITIAL_ENTREPRENEURS.find(e => e.id === memberId);
            if (member) {
              cleaned.push(member);
            }
          }
        });
        return cleaned.length > 0 ? cleaned : INITIAL_ENTREPRENEURS;
      }
    } catch (err) {
      console.error('Error loading saved profiles:', err);
    }
    return INITIAL_ENTREPRENEURS;
  });

  // Save to LocalStorage whenever entrepreneurs change
  useEffect(() => {
    try {
      localStorage.setItem('entre_nosotras_profiles_v4', JSON.stringify(entrepreneurs));
    } catch (err) {
      console.error('Error saving profiles:', err);
    }
  }, [entrepreneurs]);

  // Play brief community welcome voice + gentle ambient soundscape on page load (zero visual overlay)
  useEffect(() => {
    startSiteWelcomeAudio(COMMUNITY_WELCOME_TEXT);
  }, []);

  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Dialog Modals State
  const [selectedEntrepreneurId, setSelectedEntrepreneurId] = useState<string | null>(null);
  const [addBusinessOpen, setAddBusinessOpen] = useState(false);

  // Reset the directory data
  const handleRefreshDirectory = () => {
    setEntrepreneurs(INITIAL_ENTREPRENEURS);
    setSelectedCategory('Todos');
    setSearchQuery('');
  };

  // Review Form addition
  const handleAddReview = (entrepreneurId: string, newReview: Review) => {
    setEntrepreneurs(prev => prev.map(e => {
      if (e.id === entrepreneurId) {
        const updatedReviews = [newReview, ...e.reviews];
        const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
        const average = updatedReviews.length > 0 ? Number((totalRating / updatedReviews.length).toFixed(1)) : 0;
        return {
          ...e,
          reviews: updatedReviews,
          reviewsCount: updatedReviews.length,
          rating: average
        };
      }
      return e;
    }));
  };

  // Live filter calculator for homepage teaser directory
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

  const selectedEntrepreneur = entrepreneurs.find(e => e.id === selectedEntrepreneurId);

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab !== 'blog') setSelectedBlogArticleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="application-container" className="min-h-screen bg-[#faf8f6] font-sans flex flex-col antialiased">
      
      {/* Navbar Component */}
      <Navbar 
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onAddBusinessClick={() => setAddBusinessOpen(true)}
        onRefreshClick={handleRefreshDirectory}
      />

      {/* RENDER DEDICATED INDEPENDENT PAGES / VIEWS */}

      {/* 1. HOMEPAGE VIEW */}
      {activeTab === 'home' && (
        <main className="flex-1 w-full">
          
          {/* PRIMERA SECCIÓN: Video Principal (Hero Section Protagonista) */}
          <section 
            id="hero-banner" 
            className="w-full bg-[#1b100e] overflow-hidden border-b border-gray-100 select-none shadow-md"
          >
            <div className="w-full max-w-none mx-auto">
              <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
                <iframe 
                  src="https://player.vimeo.com/video/1215912073?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;loop=1&amp;muted=1&amp;background=1&amp;playsinline=1" 
                  frameBorder="0" 
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  className="absolute top-0 left-0 w-full h-full object-cover"
                  style={{ border: 'none' }}
                  title="Hero"
                />

                {/* Logo Oficial Transparente Superpuesto Proporcional y Responsivo (Sin fondo) */}
                <div 
                  id="hero-overlay-logo"
                  className="absolute bottom-[3.5%] right-[2.5%] w-[14%] min-w-[60px] max-w-[180px] aspect-[3083/2838] z-20 pointer-events-none flex items-center justify-center drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
                >
                  <img 
                    src={LOCAL_IMAGES.logo} 
                    alt="Entre Nosotras Logo" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain opacity-100"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Main Landing Sections Container */}
          <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 space-y-12">
            
            {/* PORTAL DE SECCIONES (ETIQUETAS INTERACTIVAS CON IMAGEN) */}
            <HomepageDoorways 
              onNavigate={handleSelectTab} 
              totalEntrepreneursCount={entrepreneurs.length} 
            />

          </div>
        </main>
      )}

      {/* 2. DEDICATED DIRECTORY PAGE */}
      {activeTab === 'directory' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6">
          <DirectoryPage 
            entrepreneurs={entrepreneurs}
            onOpenDetails={(id) => {
              unlockWelcomeAudio();
              setSelectedEntrepreneurId(id);
            }}
            onAddBusinessClick={() => setAddBusinessOpen(true)}
            onBackToHome={() => handleSelectTab('home')}
          />
        </main>
      )}

      {/* 3. DEDICATED COMMUNITY PAGE */}
      {activeTab === 'community' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6">
          <CommunityPage 
            onBackToHome={() => handleSelectTab('home')}
            onOpenEntrepreneurProfile={(id) => {
              unlockWelcomeAudio();
              setSelectedEntrepreneurId(id);
            }}
            onOpenAddBusinessModal={() => setAddBusinessOpen(true)}
          />
        </main>
      )}

      {/* 4. DEDICATED OFFERS PAGE */}
      {activeTab === 'offers' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6">
          <OffersPage onBackToHome={() => handleSelectTab('home')} />
        </main>
      )}

      {/* 5. DEDICATED EVENTS PAGE */}
      {activeTab === 'events' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6">
          <EventsPage 
            onBackToHome={() => handleSelectTab('home')}
            onOpenEntrepreneurProfile={(id) => {
              unlockWelcomeAudio();
              setSelectedEntrepreneurId(id);
            }}
          />
        </main>
      )}

      {/* 6. DEDICATED BLOG PAGE */}
      {activeTab === 'blog' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6">
          <BlogSection 
            selectedArticleId={selectedBlogArticleId}
            onBackToHome={() => handleSelectTab('home')}
          />
        </main>
      )}

      {/* 7. DEDICATED COMMUNITY RESOURCES PAGE */}
      {activeTab === 'resources' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6">
          <CommunityResourcesSection onBackToHome={() => handleSelectTab('home')} />
        </main>
      )}

      {/* 8. DEDICATED CONTACT PAGE */}
      {activeTab === 'contact' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6">
          <ContactPage onBackToHome={() => handleSelectTab('home')} />
        </main>
      )}

      {/* Entrepreneur Full Profile Details Modal */}
      {selectedEntrepreneur && (
        <ProfileDetails 
          entrepreneur={selectedEntrepreneur}
          onClose={() => setSelectedEntrepreneurId(null)}
          onAddReview={handleAddReview}
        />
      )}

      {/* Add New Entrepreneur Profile Modal */}
      {addBusinessOpen && (
        <AddProfileModal 
          onClose={() => setAddBusinessOpen(false)}
        />
      )}

      {/* Footer */}
      <footer id="app-footer" className="bg-[#3d2c29] text-[#e9c8bc] border-t border-[#523d39] mt-16 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-[#faf8f6] p-1 shrink-0 flex items-center justify-center">
                <img src={LOCAL_IMAGES.logo} alt="Logo" referrerPolicy="no-referrer" className="w-full h-full object-contain" />
              </div>
              <h3 className="font-sans font-bold text-white text-sm">ENTRE NOSOTRAS</h3>
            </div>
            <p className="text-[#dfbfae] leading-relaxed font-light">
              {t('footer.brandDesc')}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">{t('footer.navigation')}</h4>
            <ul className="space-y-1.5 text-[#dfbfae]">
              <li><button onClick={() => handleSelectTab('home')} className="hover:text-white cursor-pointer">{t('nav.home')}</button></li>
              <li><button onClick={() => handleSelectTab('community')} className="hover:text-white cursor-pointer">{t('nav.community')}</button></li>
              <li><button onClick={() => handleSelectTab('directory')} className="hover:text-white cursor-pointer">{t('nav.directory')}</button></li>
              <li><button onClick={() => handleSelectTab('offers')} className="hover:text-white cursor-pointer">{t('nav.offers')}</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">{t('footer.sections')}</h4>
            <ul className="space-y-1.5 text-[#dfbfae]">
              <li><button onClick={() => handleSelectTab('events')} className="hover:text-white cursor-pointer">{t('doorways.events')}</button></li>
              <li><button onClick={() => handleSelectTab('blog')} className="hover:text-white cursor-pointer">{t('doorways.blog')}</button></li>
              <li><button onClick={() => handleSelectTab('resources')} className="hover:text-white cursor-pointer">{t('doorways.resources')}</button></li>
              <li><button onClick={() => handleSelectTab('contact')} className="hover:text-white cursor-pointer">{t('doorways.contact')}</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">{t('footer.directContact')}</h4>
            <p className="text-[#dfbfae]">{t('footer.location')}</p>
            <p className="text-white font-mono font-bold">+1 (407) 218-1294</p>
            <button
              onClick={() => setAddBusinessOpen(true)}
              className="mt-2 px-4 py-2 bg-[#f45f44] text-white font-bold rounded-xl text-[11px] hover:bg-[#ff6f55] transition cursor-pointer"
            >
              {t('footer.addBusiness')}
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-[#523d39] text-center text-[10px] text-[#dfbfae] font-mono">
          © {new Date().getFullYear()} Entre Nosotras. {t('footer.rightsReserved')}
        </div>
      </footer>

    </div>
  );
}
