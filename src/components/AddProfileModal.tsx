/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Send, Store, Info, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface AddProfileModalProps {
  onClose: () => void;
}

export default function AddProfileModal({ onClose }: AddProfileModalProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [fullBio, setFullBio] = useState('');
  const [phone, setPhone] = useState('');
  const [instagram, setInstagram] = useState('');
  const [email, setEmail] = useState('');
  const [productsDetail, setProductsDetail] = useState('');

  const [formError, setFormError] = useState('');

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !businessName.trim() || !category.trim() || !phone.trim()) {
      setFormError(t('addModal.requiredFieldsError'));
      return;
    }

    setFormError('');

    // Format WhatsApp message
    const messageParts = [
      '¡Hola! 👋 Me gustaría sumar mi emprendimiento a la comunidad *Entre Nosotras*.\n',
      '📌 *DATOS PRINCIPALES*',
      `• *Nombre Completo:* ${name.trim()}`,
      `• *Emprendimiento:* ${businessName.trim()}`,
      `• *Rubro / Categoría:* ${category.trim()}`,
      `• *Ubicación:* ${location.trim() || 'No especificada'}`,
      '',
      '📝 *DESCRIPCIÓN Y DETALLES*',
      `• *Frase / Slogan:* ${description.trim() || 'Sin especificar'}`,
      `• *Historia / Biografía:* ${fullBio.trim() || 'Sin especificar'}`,
      '',
      '📞 *CONTACTO Y REDES*',
      `• *Teléfono / WhatsApp:* ${phone.trim()}`,
      `• *Instagram:* ${instagram.trim() ? (instagram.startsWith('@') ? instagram.trim() : `@${instagram.trim()}`) : 'No especificado'}`,
      `• *Email Comercial:* ${email.trim() || 'No especificado'}`,
      '',
      '🛍️ *PRODUCTOS Y SERVICIOS*',
      `${productsDetail.trim() || 'Se coordinará el detalle de productos directamente.'}`
    ];

    const fullMessage = messageParts.join('\n');
    const targetPhone = '14072181294'; // Admin phone number
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(fullMessage)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div id="modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm transition-opacity duration-300 overflow-y-auto">
      <div 
        id="modal-card" 
        className="relative w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform transition-all my-auto max-h-[92vh] sm:max-h-[88vh] flex flex-col"
      >
        {/* Modal Header */}
        <div id="modal-header" className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#3d2c29] text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#f45f44]/20 border border-[#f45f44]/40 flex items-center justify-center text-[#f45f44]">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-base sm:text-lg tracking-wide text-white">
                {t('addModal.title')}
              </h3>
              <p className="font-mono text-[11px] text-[#e9c8bc] tracking-wider">
                {t('addModal.subtitle')}
              </p>
            </div>
          </div>
          <button 
            id="btn-close-modal"
            onClick={onClose} 
            type="button"
            className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Form container with dedicated scrollable body & sticky action footer */}
        <form onSubmit={handleSubmitWhatsApp} className="flex flex-col flex-1 min-h-0 overflow-hidden">
          
          {/* Form Scrollable Body */}
          <div id="modal-body-scroll" className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 overscroll-contain">
            
            {/* Info Banner */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-900 flex gap-3 items-start">
              <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-emerald-950 text-sm">
                  {t('addModal.submitButton')}
                </p>
                <p className="text-emerald-800 leading-relaxed">
                  {t('addModal.footerNote')} <strong className="font-mono text-emerald-950">+1 (407) 218-1294</strong>
                </p>
              </div>
            </div>

            {formError && (
              <div id="form-error-banner" className="p-3 bg-red-50 border-l-4 border-red-500 rounded-r text-xs text-red-700 font-bold">
                {formError}
              </div>
            )}
            
            {/* Step 1: Principal Details */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-[#3d2c29] uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 pb-2">
                <Sparkles className="w-4 h-4 text-[#f45f44]" />
                {t('addModal.sectionPersonal')}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="input-owner-name" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                    {t('addModal.nameLabel')} *
                  </label>
                  <input 
                    id="input-owner-name"
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('addModal.namePlaceholder')} 
                    className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="input-biz-name" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                    {t('addModal.businessNameLabel')} *
                  </label>
                  <input 
                    id="input-biz-name"
                    type="text" 
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={t('addModal.businessNamePlaceholder')} 
                    className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="input-category-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                    {t('addModal.categoryLabel')} *
                  </label>
                  <input 
                    id="input-category-text"
                    type="text" 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder={t('addModal.selectCategory')} 
                    className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="input-loc-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                    {t('addModal.locationLabel')}
                  </label>
                  <input 
                    id="input-loc-text"
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t('addModal.locationPlaceholder')} 
                    className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="input-desc-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                  {t('addModal.phraseLabel')}
                </label>
                <input 
                  id="input-desc-text"
                  type="text" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t('addModal.phrasePlaceholder')} 
                  className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="input-bio-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                  {t('addModal.storyLabel')}
                </label>
                <textarea 
                  id="input-bio-text"
                  rows={3}
                  value={fullBio}
                  onChange={(e) => setFullBio(e.target.value)}
                  placeholder={t('addModal.storyPlaceholder')} 
                  className="w-full px-3.5 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] focus:border-transparent transition-all resize-none"
                ></textarea>
              </div>
            </div>

            {/* Step 2: Contact Information */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold text-[#3d2c29] uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 pb-2">
                <Info className="w-4 h-4 text-[#f45f44]" />
                {t('addModal.sectionContact')}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="input-phone-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                    {t('addModal.phoneLabel')} *
                  </label>
                  <input 
                    id="input-phone-text"
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('addModal.phonePlaceholder')} 
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="input-instagram-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                    {t('addModal.instagramLabel')}
                  </label>
                  <input 
                    id="input-instagram-text"
                    type="text" 
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder={t('addModal.instagramPlaceholder')} 
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="input-email-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                    {t('addModal.emailLabel')}
                  </label>
                  <input 
                    id="input-email-text"
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('addModal.emailPlaceholder')} 
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Products and Services Details */}
            <div className="space-y-4 pt-2 pb-4">
              <h4 className="text-xs font-bold text-[#3d2c29] uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 pb-2">
                <Store className="w-4 h-4 text-[#f45f44]" />
                {t('addModal.sectionProducts')}
              </h4>

              <div>
                <label htmlFor="input-products-text" className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wider">
                  {t('addModal.productsLabel')}
                </label>
                <textarea 
                  id="input-products-text"
                  rows={4}
                  value={productsDetail}
                  onChange={(e) => setProductsDetail(e.target.value)}
                  placeholder={t('addModal.productsPlaceholder')} 
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f45f44] transition-all resize-none"
                ></textarea>
                <span className="text-[11px] text-gray-500 mt-1 block">
                  {t('addModal.footerNote')}
                </span>
              </div>
            </div>

          </div>

          {/* Sticky Modal Action Footer */}
          <div id="modal-footer" className="p-4 sm:px-6 py-3.5 bg-gray-50 border-t border-gray-200 flex flex-col-reverse sm:flex-row gap-3 items-center justify-between shrink-0 shadow-md z-10">
            <button
              id="btn-cancel-modal"
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition cursor-pointer"
            >
              {t('addModal.cancelButton')}
            </button>

            <button
              id="btn-submit-whatsapp"
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 font-bold text-sm bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {t('addModal.submitButton')} (+1 407 218-1294)
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
