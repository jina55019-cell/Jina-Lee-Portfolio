import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/src/context/LanguageContext';
import { UI_TEXT } from '@/src/data/content';
import { cn } from '@/src/lib/utils';

import { usePortfolio } from '@/src/context/PortfolioContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { settings } = usePortfolio();
  const location = useLocation();

  const logoUrl = settings?.profile?.logoUrl;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { label: t(UI_TEXT.nav.works), path: '/works' },
    { label: t(UI_TEXT.nav.services), path: '/services' },
    { label: t(UI_TEXT.nav.about), path: '/about' },
    { label: t(UI_TEXT.nav.visualNotes), path: '/visual-notes' },
    { label: t(UI_TEXT.nav.contact), path: '/contact' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500",
        isScrolled || isMobileMenuOpen ? "bg-bg-warm py-4 border-b border-divider" : "bg-transparent py-8"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between relative z-50">
        <Link to="/" className="flex items-center">
          {logoUrl ? (
            <img src={logoUrl} alt="Jina Lee" className="h-6 md:h-8 w-auto object-contain" referrerPolicy="no-referrer" />
          ) : (
            <span className="text-xl md:text-2xl font-light tracking-tighter">
              Jina Lee
            </span>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={cn(
                "text-sm tracking-wide hover:text-text-secondary transition-colors",
                location.pathname === item.path ? "text-text-primary font-medium" : "text-text-secondary"
              )}
            >
              {item.label}
            </Link>
          ))}
          
          <div className="flex items-center space-x-2 border-l border-divider pl-8 ml-4">
            <button 
              onClick={() => setLanguage('EN')}
              className={cn("text-xs tracking-widest", language === 'EN' ? "font-bold" : "opacity-40")}
            >
              EN
            </button>
            <span className="text-divider">/</span>
            <button 
              onClick={() => setLanguage('KR')}
              className={cn("text-xs tracking-widest", language === 'KR' ? "font-bold" : "opacity-40")}
            >
              KR
            </button>
          </div>

          <Link 
            to="/contact" 
            className="bg-text-primary text-white text-xs px-6 py-3 rounded-full hover:opacity-90 transition-opacity tracking-widest uppercase"
          >
            {t(UI_TEXT.nav.startProject)}
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 relative z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-bg-warm z-40 pt-32 px-6 lg:hidden flex flex-col"
          >
            <div className="flex flex-col space-y-8">
              {navItems.map((item) => (
                <Link 
                  key={item.path} 
                  to={item.path}
                  className="text-3xl font-light tracking-tight"
                >
                  {item.label}
                </Link>
              ))}
              
              <div className="pt-8 border-t border-divider flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => setLanguage('EN')}
                    className={cn("text-sm tracking-widest", language === 'EN' ? "font-bold" : "opacity-40")}
                  >
                    ENGLISH
                  </button>
                  <button 
                    onClick={() => setLanguage('KR')}
                    className={cn("text-sm tracking-widest", language === 'KR' ? "font-bold" : "opacity-40")}
                  >
                    한국어
                  </button>
                </div>
              </div>

              <Link 
                to="/contact" 
                className="bg-text-primary text-white text-center py-4 rounded-full tracking-widest uppercase text-sm"
              >
                {t(UI_TEXT.nav.startProject)}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
