import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/src/context/LanguageContext';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { UI_TEXT } from '@/src/data/content';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function About() {
  const { t } = useLanguage();
  const { settings } = usePortfolio();

  const formatUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `https://${url}`;
  };

  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    if (url.includes('vimeo.com')) {
      const id = url.split('/').pop();
      return `https://player.vimeo.com/video/${id}?autoplay=1&loop=1&muted=1&background=1`;
    }
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let id = '';
      if (url.includes('youtube.com')) {
        id = new URL(url).searchParams.get('v') || '';
      } else {
        id = url.split('/').pop() || '';
      }
      return `https://www.youtube.com/embed/${id}?autoplay=1&loop=1&mute=1&playlist=${id}`;
    }
    return null;
  };

  const heroEmbedUrl = getEmbedUrl(settings?.profile?.aboutHeroUrl);

  return (
    <main className="pt-40 pb-48 px-6 bg-bg-warm">
      <div className="container mx-auto">
        {/* SECTION 1: ABOUT HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-48">
          <div className="lg:col-span-4">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-light tracking-tight sticky top-40"
            >
              {t(UI_TEXT.about.title)}
            </motion.h1>
          </div>
          
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-2xl"
            >
              <h2 className="text-3xl md:text-5xl font-light leading-tight mb-12 tracking-tight text-text-primary">
                {t(UI_TEXT.about.hero.headline)}
              </h2>
              
              <div className="space-y-8 text-lg md:text-xl text-text-secondary leading-relaxed font-light">
                <p className="text-text-primary font-normal">
                  {t(UI_TEXT.about.hero.body)}
                </p>
                <p>
                  {t(UI_TEXT.about.hero.secondary)}
                </p>
              </div>

              {/* Refined Visual Block */}
              <div className="mt-20 aspect-[16/9] bg-bg-secondary rounded-2xl overflow-hidden border border-divider relative">
                {heroEmbedUrl ? (
                  <iframe 
                    src={heroEmbedUrl}
                    className="absolute inset-0 w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : settings?.profile?.aboutHeroUrl?.endsWith('.mp4') || !settings?.profile?.aboutHeroUrl?.includes('.') ? (
                  <video 
                    src={settings?.profile?.aboutHeroUrl || "https://assets.mixkit.co/videos/preview/mixkit-liquid-bubbles-and-ripples-4384-large.mp4"}
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    className="w-full h-full object-cover opacity-90 grayscale-[0.2]"
                  />
                ) : (
                  <img 
                    src={settings?.profile?.aboutHeroUrl} 
                    alt="About Hero" 
                    className="w-full h-full object-cover opacity-90 grayscale-[0.2]"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: WHY BRANDS CHOOSE JINA LEE */}
        <section className="mb-48">
          <div className="max-w-3xl mb-24">
            <h2 className="text-xs uppercase tracking-[0.3em] text-text-secondary mb-8">
              {t(UI_TEXT.about.trust.title)}
            </h2>
            <p className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              {t(UI_TEXT.about.trust.intro)}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-divider border border-divider overflow-hidden rounded-xl">
            {UI_TEXT.about.trust.cards.map((card, i) => (
              <div key={i} className="bg-card p-10 md:p-16 hover:bg-bg-warm transition-colors group">
                <h3 className="text-xl md:text-2xl font-medium mb-6 tracking-tight">{t(card.title)}</h3>
                <p className="text-text-secondary leading-relaxed text-base md:text-lg max-w-md">
                  {t(card.body)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: PRESENCE */}
        <section className="mb-48 border-t border-divider pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-xs uppercase tracking-[0.3em] text-text-secondary">
                {t(UI_TEXT.about.presence.title)}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {[
                  { id: 'behance', label: t(UI_TEXT.about.presence.behance), url: settings?.profile?.behance, name: 'Behance' },
                  { id: 'vimeo', label: t(UI_TEXT.about.presence.vimeo), url: settings?.profile?.vimeo, name: 'Vimeo' },
                  { id: 'instagram', label: t(UI_TEXT.about.presence.instagram), url: settings?.profile?.instagram, name: 'Instagram' },
                  { id: 'linkedin', label: t(UI_TEXT.about.presence.linkedin), url: settings?.profile?.linkedin, name: 'LinkedIn' },
                ].map((channel) => (
                  <a 
                    key={channel.id}
                    href={formatUrl(channel.url) || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium uppercase tracking-widest group-hover:text-text-secondary transition-colors">
                        {channel.name}
                      </span>
                      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {channel.label}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CTA */}
        <section className="text-center pt-24 border-t border-divider">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              to="/works" 
              className="inline-flex items-center space-x-4 bg-text-primary text-white px-12 py-6 rounded-full text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
            >
              <span>{t(UI_TEXT.about.cta)}</span>
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
