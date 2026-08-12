/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BookOpen, Search, Sparkles, Heart, Flame, ThumbsUp, Lightbulb, 
  MessageSquare, MessageCircle, Share2, Clock, Calendar, ArrowLeft, ArrowRight, X, Send, Check
} from 'lucide-react';
import { BLOG_CATEGORIES, INITIAL_BLOG_POSTS, BlogPost, BlogComment } from '../blogData';

interface BlogSectionProps {
  onBackToHome?: () => void;
  selectedArticleId?: string | null;
}

export default function BlogSection({ onBackToHome, selectedArticleId }: BlogSectionProps) {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Active post state for full reading view
  const [activePost, setActivePost] = useState<BlogPost | null>(() => {
    if (selectedArticleId) {
      return INITIAL_BLOG_POSTS.find(p => p.id === selectedArticleId) || null;
    }
    return null;
  });

  // Comment Form State for Active Post
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [commentSuccess, setCommentSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Filter posts based on category and search query
  const filteredPosts = posts.filter(post => {
    const matchesCat = selectedCategory === 'Todos' || post.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = !query || 
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.authorName.toLowerCase().includes(query) ||
      post.tags.some(t => t.toLowerCase().includes(query));
    
    return matchesCat && matchesQuery;
  });

  // Handle live article reactions
  const handleReaction = (postId: string, type: 'inspires' | 'bravo' | 'useful' | 'fire') => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          reactions: {
            ...p.reactions,
            [type]: p.reactions[type] + 1
          }
        };
      }
      return p;
    }));

    if (activePost && activePost.id === postId) {
      setActivePost(prev => prev ? {
        ...prev,
        reactions: {
          ...prev.reactions,
          [type]: prev.reactions[type] + 1
        }
      } : null);
    }
  };

  // Handle adding new comment
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePost || !commentName.trim() || !commentText.trim()) return;

    const newComment: BlogComment = {
      id: `c-${Date.now()}`,
      author: commentName.trim(),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120',
      comment: commentText.trim(),
      date: 'Ahora mismo'
    };

    setPosts(prev => prev.map(p => {
      if (p.id === activePost.id) {
        return {
          ...p,
          comments: [newComment, ...p.comments]
        };
      }
      return p;
    }));

    setActivePost(prev => prev ? {
      ...prev,
      comments: [newComment, ...prev.comments]
    } : null);

    setCommentName('');
    setCommentText('');
    setCommentSuccess(true);
    setTimeout(() => setCommentSuccess(false), 3000);
  };

  const handleShareWhatsApp = (post: BlogPost) => {
    const text = `Te comparto este inspirador artículo del Blog de Entre Nosotras:\n\n*${post.title}*\n\n"${post.excerpt}"\n\nLéelo completo en la comunidad.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Scroll to top helper
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="blog-page-container" className="w-full space-y-6 animate-fadeIn pb-12">
      
      {/* Top Breadcrumbs & Back Navigation */}
      <nav id="blog-breadcrumbs" className="flex items-center justify-between text-xs text-gray-500 font-mono">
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
          <button
            onClick={() => {
              setActivePost(null);
              scrollToTop();
            }}
            className="text-[#3d2c29] font-bold hover:underline cursor-pointer"
          >
            Blog Revista Entre Nosotras
          </button>
          {activePost && (
            <>
              <span>/</span>
              <span className="text-gray-400 truncate max-w-[160px] sm:max-w-xs">{activePost.title}</span>
            </>
          )}
        </div>

        <span className="bg-[#f45f44]/10 text-[#f45f44] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
          {posts.length} {posts.length === 1 ? 'Artículo' : 'Artículos'}
        </span>
      </nav>

      {/* DEDICATED FULL ARTICLE READING VIEW */}
      {activePost ? (
        <section id="dedicated-article-page" className="w-full max-w-4xl mx-auto space-y-6 animate-fadeIn">
          
          {/* Top Return Action Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-gray-200/90 shadow-xs">
            <button
              type="button"
              onClick={() => {
                setActivePost(null);
                scrollToTop();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#3d2c29] hover:bg-[#f45f44] text-white font-sans font-bold text-xs sm:text-sm shadow-xs transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#e9c8bc]" />
              <span>Volver a la Lista de Artículos</span>
            </button>

            <div className="flex items-center justify-end gap-2 text-xs font-mono text-gray-500">
              <span className="text-[#f45f44] font-bold">Lectura Activa</span>
              <span>•</span>
              <span className="text-gray-600">{activePost.readTime} de lectura</span>
            </div>
          </div>

          {/* Main Article Reading Container */}
          <article className="bg-white rounded-3xl border border-gray-200/90 shadow-xs p-6 sm:p-10 space-y-8">
            
            {/* Header Info */}
            <div className="space-y-4 border-b border-gray-100 pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="bg-[#f45f44] text-white font-bold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full shadow-xs">
                  {activePost.category}
                </span>

                <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="w-4 h-4 text-[#f45f44]" /> {activePost.date}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#f45f44]" /> {activePost.readTime}</span>
                </div>
              </div>

              <h1 className="font-sans font-black text-2xl sm:text-4xl text-[#3d2c29] leading-tight">
                {activePost.title}
              </h1>

              {/* Author Card */}
              <div className="flex items-center gap-3.5 pt-2">
                <img 
                  src={activePost.authorAvatar} 
                  alt={activePost.authorName} 
                  loading="eager"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#f45f44] shadow-xs"
                />
                <div>
                  <p className="font-bold text-gray-900 text-sm sm:text-base">{activePost.authorName}</p>
                  <p className="text-xs text-gray-500 font-medium">{activePost.authorRole}</p>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative w-full h-64 sm:h-[420px] md:h-[480px] rounded-2xl overflow-hidden bg-[#2a1d1b] shadow-xs border border-gray-200/80">
              <img 
                src={activePost.featuredImage} 
                alt={activePost.title} 
                loading="eager"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${activePost.imagePos || 'object-[center_20%]'} transition-transform duration-500`}
              />
            </div>

            {/* Excerpt Lead Paragraph */}
            <div className="p-4 sm:p-5 bg-[#faf8f6] border-l-4 border-[#f45f44] rounded-r-2xl text-gray-800 font-medium text-sm sm:text-base leading-relaxed">
              "{activePost.excerpt}"
            </div>

            {/* Article Content Body */}
            <div className="space-y-5 text-gray-800 text-sm sm:text-base leading-relaxed font-normal">
              {activePost.content.map((paragraph, idx) => (
                <p key={idx} className="text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
              {activePost.tags.map(tag => (
                <span key={tag} className="text-xs font-mono font-bold bg-gray-100 text-gray-700 px-3 py-1.5 rounded-xl">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Interactive Reaction Buttons */}
            <div className="bg-[#faf8f6] border border-[#f0e3de] rounded-2xl p-6 space-y-4">
              <p className="text-xs font-bold text-[#3d2c29] uppercase tracking-wider text-center">
                ¿Qué te pareció este artículo? Reacciona para apoyar a la autora
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button 
                  type="button"
                  onClick={() => handleReaction(activePost.id, 'inspires')}
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white hover:bg-rose-50 border border-gray-200 hover:border-rose-300 text-xs font-bold text-gray-700 hover:text-rose-600 transition cursor-pointer shadow-xs"
                >
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <span>Me inspira ({activePost.reactions.inspires})</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleReaction(activePost.id, 'bravo')}
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white hover:bg-amber-50 border border-gray-200 hover:border-amber-300 text-xs font-bold text-gray-700 hover:text-amber-600 transition cursor-pointer shadow-xs"
                >
                  <ThumbsUp className="w-4 h-4 text-amber-500" />
                  <span>Bravo ({activePost.reactions.bravo})</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleReaction(activePost.id, 'useful')}
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 text-xs font-bold text-gray-700 hover:text-emerald-600 transition cursor-pointer shadow-xs"
                >
                  <Lightbulb className="w-4 h-4 text-emerald-500" />
                  <span>Útil ({activePost.reactions.useful})</span>
                </button>

                <button 
                  type="button"
                  onClick={() => handleReaction(activePost.id, 'fire')}
                  className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white hover:bg-orange-50 border border-gray-200 hover:border-orange-300 text-xs font-bold text-gray-700 hover:text-orange-600 transition cursor-pointer shadow-xs"
                >
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                  <span>Excelente ({activePost.reactions.fire})</span>
                </button>
              </div>

              {/* Social Share Bar */}
              <div className="pt-4 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-bold text-gray-700 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-[#f45f44]" /> Compartir este artículo
                </span>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => handleShareWhatsApp(activePost)}
                    className="px-4 py-2 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#20bd5a] transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    WhatsApp
                  </button>
                  <button 
                    type="button"
                    onClick={handleCopyLink}
                    className="px-4 py-2 bg-gray-200 text-gray-800 font-bold rounded-xl hover:bg-gray-300 transition flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : null}
                    {copiedLink ? '¡Enlace Copiado!' : 'Copiar Enlace'}
                  </button>
                </div>
              </div>
            </div>

            {/* COMMENTS & REFLECTIONS SECTION */}
            <div className="space-y-6 pt-6 border-t border-gray-100">
              <h3 className="font-sans font-bold text-lg sm:text-xl text-[#3d2c29] flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#f45f44]" />
                Comentarios y Reflexiones ({activePost.comments.length})
              </h3>

              {/* List existing comments */}
              <div className="space-y-3">
                {activePost.comments.length === 0 ? (
                  <p className="text-xs sm:text-sm text-gray-500 italic bg-gray-50 p-5 rounded-2xl text-center border border-gray-100">
                    Sé la primera en dejar un comentario o pregunta sobre este tema.
                  </p>
                ) : (
                  activePost.comments.map(c => (
                    <div key={c.id} className="bg-gray-50 border border-gray-200/80 p-4 sm:p-5 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2.5">
                          <img src={c.avatar} alt={c.author} loading="lazy" className="w-7 h-7 rounded-full object-cover" />
                          <span className="font-bold text-gray-900">{c.author}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-mono">{c.date}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-700 sm:pl-9 font-normal leading-relaxed">{c.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Submit new comment form */}
              <form onSubmit={handleAddComment} className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs">
                <p className="text-xs sm:text-sm font-bold text-[#3d2c29]">Deja tu reflexión o mensaje para la autora:</p>
                
                {commentSuccess && (
                  <div className="p-3 bg-emerald-50 text-emerald-800 text-xs rounded-xl font-bold border border-emerald-200">
                    ¡Tu comentario ha sido publicado con éxito!
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    placeholder="Tu nombre completo" 
                    className="px-3.5 py-2.5 text-xs sm:text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44]"
                    required
                  />
                </div>

                <textarea 
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Escribe tu reflexión o pregunta aquí..."
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] resize-none"
                  required
                ></textarea>

                <div className="flex justify-end">
                  <button 
                    type="submit"
                    className="px-6 py-2.5 bg-[#3d2c29] hover:bg-[#f45f44] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition cursor-pointer flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" /> Publicar Comentario
                  </button>
                </div>
              </form>
            </div>

            {/* Bottom Return & Connect Bar */}
            <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setActivePost(null);
                  scrollToTop();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#3d2c29] hover:bg-[#523d39] text-white text-xs sm:text-sm font-bold transition shadow-xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#f45f44]" />
                <span>Regresar a la Lista de Artículos</span>
              </button>

              <a
                href={`https://wa.me/14072181294?text=${encodeURIComponent(`Hola, leí el artículo "${activePost.title}" en el Blog de Entre Nosotras y me gustaría conectar.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold transition shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>

          </article>

        </section>
      ) : (
        /* MAIN BLOG HUB LIST VIEW */
        <>
          {/* Magazine Hero Header */}
          <header id="blog-hero" className="bg-[#3d2c29] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#f45f44]/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase text-[#e9c8bc] bg-white/10 tracking-widest">
                <BookOpen className="w-3.5 h-3.5 text-[#f45f44]" />
                Edición Digital & Comunidad
              </span>

              <h2 className="font-sans font-black text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                Historias, Formación y Sabiduría Emprendedora
              </h2>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                Un espacio editorial donde compartimos estrategias de negocio, belleza, salud, finanzas y vivencias de la red. Aprende, inspírate y conecta con otras mujeres creadoras.
              </p>

              {/* Search bar inside header */}
              <div className="pt-2 max-w-xl">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar temas (ej: 'balayage', 'salud capilar', 'belleza')..."
                    className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] placeholder-gray-400 shadow-sm"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-3 top-3 text-gray-400 hover:text-gray-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Categories Filter Tabs */}
          <div id="blog-categories-tabs" className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all tracking-wide cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-[#3d2c29] text-[#e9c8bc] shadow-sm' 
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Main Blog Cards Grid */}
          {filteredPosts.length === 0 ? (
            <div className="p-12 border-2 border-dashed border-gray-200 rounded-3xl text-center max-w-md mx-auto space-y-3 bg-white">
              <BookOpen className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="font-bold text-gray-700 text-sm">No encontramos artículos para esta búsqueda</p>
              <button 
                onClick={() => { setSelectedCategory('Todos'); setSearchQuery(''); }}
                className="px-4 py-1.5 text-xs font-bold bg-[#3d2c29] text-white rounded-full cursor-pointer"
              >
                Ver todos los artículos
              </button>
            </div>
          ) : (
            <div id="blog-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article 
                  key={post.id}
                  onClick={() => {
                    setActivePost(post);
                    scrollToTop();
                  }}
                  className="bg-white rounded-2xl border border-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    {/* Image & Category Pill */}
                    <div className="relative h-52 sm:h-56 bg-[#2a1d1b] overflow-hidden">
                      <img 
                        src={post.featuredImage} 
                        alt={post.title} 
                        loading="eager"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${post.imagePos || 'object-[center_20%]'} group-hover:scale-105 transition-transform duration-500`}
                      />
                      <span className="absolute top-3 left-3 bg-[#f45f44] text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                        {post.category}
                      </span>
                      <span className="absolute bottom-3 right-3 bg-black/75 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {post.readTime}
                      </span>
                    </div>

                    {/* Content preview */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center gap-2 text-[11px] text-gray-500 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-[#f45f44]" />
                        <span>{post.date}</span>
                      </div>

                      <h3 className="font-sans font-bold text-base text-[#3d2c29] group-hover:text-[#f45f44] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed font-light">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-5 border-t border-gray-50 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <img 
                        src={post.authorAvatar} 
                        alt={post.authorName} 
                        loading="lazy"
                        className="w-6 h-6 rounded-full object-cover border border-gray-200"
                      />
                      <span className="text-xs font-semibold text-gray-700 truncate max-w-[120px]">{post.authorName}</span>
                    </div>

                    <span className="font-bold text-[#f45f44] text-xs inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Leer artículo <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Entrepreneur Author Invite Banner */}
          <section id="blog-author-invite" className="bg-[#fcf8f6] border border-[#f0e3de] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#f45f44] bg-[#f45f44]/10 px-2.5 py-0.5 rounded-full">
                Comunidad Creadora
              </span>
              <h4 className="font-sans font-bold text-lg text-[#3d2c29]">
                ¿Eres emprendedora de Entre Nosotras y quieres publicar tu artículo?
              </h4>
              <p className="text-xs text-gray-600 max-w-xl font-light">
                Publica tus consejos de negocio, historia de superación o especialidad técnica para inspirar a más de 500 mujeres de la comunidad.
              </p>
            </div>

            <a 
              href="https://wa.me/14072181294?text=¡Hola!%20Soy%20emprendedora%20de%20Entre%20Nosotras%20y%20me%20gustaría%20publicar%20un%20artículo%20en%20el%20Blog."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#f45f44] hover:bg-[#ff6f55] text-white font-bold text-xs rounded-full shadow-md transition shrink-0 cursor-pointer text-center"
            >
              Proponer Artículo por WhatsApp
            </a>
          </section>
        </>
      )}

    </div>
  );
}
