import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/context/LanguageContext';
import { UI_TEXT } from '@/src/data/content';

import { usePortfolio } from '@/src/context/PortfolioContext';

export default function Footer() {
  const { t } = useLanguage();
  const { settings } = usePortfolio();
  const logoUrl = settings?.profile?.logoUrl;

  const formatUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `https://${url}`;
  };

  return (
    <footer className="bg-bg-secondary pt-24 pb-12 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center mb-6">
              {logoUrl ? (
                <img src={logoUrl} alt="Jina Lee" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
              ) : (
                <span className="text-2xl font-light tracking-tighter">
                  Jina Lee
                </span>
              )}
            </Link>
            <p className="text-text-secondary max-w-xs leading-relaxed">
              {t(UI_TEXT.footer.role)}
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-text-secondary mb-6">Navigation</h4>
            <nav className="flex flex-col space-y-4">
              <Link to="/works" className="text-sm hover:text-text-secondary transition-colors">{t(UI_TEXT.nav.works)}</Link>
              <Link to="/services" className="text-sm hover:text-text-secondary transition-colors">{t(UI_TEXT.nav.services)}</Link>
              <Link to="/about" className="text-sm hover:text-text-secondary transition-colors">{t(UI_TEXT.nav.about)}</Link>
              <Link to="/visual-notes" className="text-sm hover:text-text-secondary transition-colors">{t(UI_TEXT.nav.visualNotes)}</Link>
              <Link to="/contact" className="text-sm hover:text-text-secondary transition-colors">{t(UI_TEXT.nav.contact)}</Link>
            </nav>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-text-secondary mb-6">Contact</h4>
            <div className="flex flex-col space-y-4">
              <a href={`tel:${settings?.profile?.phone || '+82 10 7758 7502'}`} className="text-sm hover:text-text-secondary transition-colors">
                {settings?.profile?.phone || '+82 10 7758 7502'}
              </a>
              <a href="mailto:jalee.designer@gmail.com" className="text-sm hover:text-text-secondary transition-colors">jalee.designer@gmail.com</a>
              <div className="pt-4 flex space-x-4">
                {settings?.profile?.behance && (
                  <a href={formatUrl(settings.profile.behance)} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">Behance</a>
                )}
                {settings?.profile?.vimeo && (
                  <a href={formatUrl(settings.profile.vimeo)} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">Vimeo</a>
                )}
                {settings?.profile?.instagram && (
                  <a href={formatUrl(settings.profile.instagram)} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">Instagram</a>
                )}
                {settings?.profile?.linkedin && (
                  <a href={formatUrl(settings.profile.linkedin)} target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">LinkedIn</a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-divider pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-text-secondary/60">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <p>© 2024 JINA LEE. ALL RIGHTS RESERVED.</p>
            <Link to="/admin" className="hover:text-text-primary transition-colors">Admin Access</Link>
          </div>
          <p className="mt-4 md:mt-0 italic">Refined Archive of Motion & Visuals</p>
        </div>
      </div>
    </footer>
  );
}
