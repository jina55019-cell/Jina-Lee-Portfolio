import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { UI_TEXT } from '@/src/data/content';
import { usePortfolio } from '@/src/context/PortfolioContext';

export default function Contact() {
  const { t } = useLanguage();
  const { settings } = usePortfolio();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      navigate('/thank-you');
    }, 1500);
  };

  return (
    <main className="pt-40 pb-32 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-5">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-light tracking-tight mb-8"
            >
              {t(UI_TEXT.contact.title)}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-text-secondary leading-relaxed mb-12"
            >
              {t(UI_TEXT.contact.intro)}
            </motion.p>
            
            <div className="space-y-8 pt-12 border-t border-divider">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-4">Direct Contact</h4>
                <div className="flex flex-col space-y-2">
                  <a href={`tel:${settings?.profile?.phone || '+82 10 7758 7502'}`} className="text-2xl font-light hover:text-text-secondary transition-colors">
                    {settings?.profile?.phone || '+82 10 7758 7502'}
                  </a>
                  <a href="mailto:jalee.designer@gmail.com" className="text-2xl font-light hover:text-text-secondary transition-colors">jalee.designer@gmail.com</a>
                </div>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-4">Social</h4>
                <div className="flex space-x-6">
                  {settings?.profile?.behance && (
                    <a href={settings.profile.behance} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">Behance</a>
                  )}
                  {settings?.profile?.vimeo && (
                    <a href={settings.profile.vimeo} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">Vimeo</a>
                  )}
                  {settings?.profile?.instagram && (
                    <a href={settings.profile.instagram} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">Instagram</a>
                  )}
                  {settings?.profile?.linkedin && (
                    <a href={settings.profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">LinkedIn</a>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card p-8 md:p-12 rounded-2xl border border-divider"
            >
              <p className="text-sm text-text-secondary mb-12 italic">
                {t(UI_TEXT.contact.support)}
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">{t(UI_TEXT.contact.form.name)}</label>
                    <input required type="text" className="w-full bg-transparent border-b border-divider py-2 focus:border-text-primary outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">{t(UI_TEXT.contact.form.brand)}</label>
                    <input required type="text" className="w-full bg-transparent border-b border-divider py-2 focus:border-text-primary outline-none transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">{t(UI_TEXT.contact.form.email)}</label>
                    <input required type="email" className="w-full bg-transparent border-b border-divider py-2 focus:border-text-primary outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-text-secondary">{t(UI_TEXT.contact.form.phone)}</label>
                    <input type="tel" className="w-full bg-transparent border-b border-divider py-2 focus:border-text-primary outline-none transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-text-secondary">{t(UI_TEXT.contact.form.projectType)}</label>
                  <select className="w-full bg-transparent border-b border-divider py-2 focus:border-text-primary outline-none transition-colors">
                    <option value="product-film">Product Launch Film</option>
                    <option value="campaign">Beauty Campaign Motion</option>
                    <option value="short-form">Social Short-form Ads</option>
                    <option value="ai-direction">AI Visual Direction</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-text-secondary">{t(UI_TEXT.contact.form.details)}</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-divider py-2 focus:border-text-primary outline-none transition-colors resize-none" />
                </div>

                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className="w-full bg-text-primary text-white py-5 rounded-full text-sm tracking-widest uppercase hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : t(UI_TEXT.contact.form.submit)}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
