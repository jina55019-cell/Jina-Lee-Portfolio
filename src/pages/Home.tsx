import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { UI_TEXT, SERVICES_DATA } from '@/src/data/content';
import ProjectCard from '@/src/components/ProjectCard';
import VisualNoteCard from '@/src/components/VisualNoteCard';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const { t } = useLanguage();
  const { works, visualNotes, services: contextServices, settings, loading } = usePortfolio();
  const featuredWorks = works.filter(w => w.featured);
  
  // Use services from context if available, otherwise fallback to default data
  const displayServices = contextServices.length > 0 ? contextServices.map(s => ({
    id: s.id,
    title: { en: s.title_en, kr: s.title_kr },
    desc: { en: s.desc_en, kr: s.desc_kr }
  })) : SERVICES_DATA;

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

  const heroEmbedUrl = getEmbedUrl(settings?.profile?.homeHeroUrl);

  return (
    <main className="pt-20">
      {/* SECTION 1 — HERO */}
      <section className="min-h-[90vh] flex flex-col justify-center px-6 py-24 relative overflow-hidden">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[0.95] mb-8"
            >
              {t(UI_TEXT.home.heroTitle)}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed mb-12"
            >
              {t(UI_TEXT.home.heroSub)}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link 
                to="/works" 
                className="bg-text-primary text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
              >
                {t(UI_TEXT.home.viewWorks)}
              </Link>
              <Link 
                to="/contact" 
                className="border border-divider px-8 py-4 rounded-full text-sm tracking-widest uppercase hover:bg-bg-secondary transition-colors"
              >
                {t(UI_TEXT.nav.startProject)}
              </Link>
            </motion.div>
          </div>
          
          <div className="lg:col-span-5 relative aspect-[4/5] lg:aspect-square">
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
               className="w-full h-full bg-bg-secondary overflow-hidden rounded-2xl shadow-soft relative"
             >
                {heroEmbedUrl ? (
                  <iframe 
                    src={heroEmbedUrl}
                    className="absolute inset-0 w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : settings?.profile?.homeHeroUrl?.endsWith('.mp4') || !settings?.profile?.homeHeroUrl?.includes('.') ? (
                  <video 
                    src={settings?.profile?.homeHeroUrl || "https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-water-splashing-against-a-black-background-4386-large.mp4"}
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    className="w-full h-full object-cover opacity-80"
                  />
                ) : (
                  <img 
                    src={settings?.profile?.homeHeroUrl} 
                    alt="Hero" 
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                )}
             </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — POSITIONING STATEMENT */}
      <section className="py-32 px-6 border-y border-divider">
        <div className="container mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-light leading-tight max-w-4xl mx-auto"
          >
            {t(UI_TEXT.home.positioning)}
          </motion.p>
        </div>
      </section>

      {/* SECTION 3 — FEATURED WORKS */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-3xl font-light tracking-tight">{t(UI_TEXT.nav.works)}</h2>
            <Link to="/works" className="text-xs uppercase tracking-widest flex items-center group">
              {t(UI_TEXT.home.browseArchive)} <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            {featuredWorks.map((project, idx) => (
              <ProjectCard key={project.id} project={project} large={idx === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — ARCHIVE PREVIEW */}
      <section className="py-32 px-6 bg-bg-secondary">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-light tracking-tight mb-8">{t(UI_TEXT.home.archiveTitle)}</h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-12 max-w-lg">
              {t(UI_TEXT.home.archiveDesc)}
            </p>
            <Link 
              to="/works" 
              className="inline-block border-b border-text-primary pb-1 text-sm tracking-widest uppercase hover:opacity-60 transition-opacity"
            >
              {t(UI_TEXT.home.browseArchive)}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
             {[1,2,3,4].map(i => (
               <div key={i} className="aspect-square bg-bg-warm overflow-hidden">
                 <img src={`https://picsum.photos/seed/archive${i}/600/600`} alt="" className="w-full h-full object-cover opacity-50" />
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHAT I CREATE */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="max-w-3xl mb-24">
            <h2 className="text-xs uppercase tracking-[0.3em] text-text-secondary mb-8">{t(UI_TEXT.home.whatICreate)}</h2>
            <p className="text-3xl md:text-4xl font-light leading-tight">
              {t(UI_TEXT.home.whatICreateIntro)}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {displayServices.map((service, idx) => (
              <div key={service.id || idx} className="p-8 border border-divider hover:border-text-primary/20 transition-colors">
                <span className="text-[10px] text-text-secondary mb-4 block">0{idx + 1}</span>
                <h3 className="text-xl font-medium mb-4">{t(service.title)}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{t(service.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — WHY CHOOSE JINA LEE (TRUST) */}
      <section className="py-32 px-6 bg-bg-secondary border-y border-divider">
        <div className="container mx-auto">
          <div className="max-w-3xl mb-24">
            <h2 className="text-xs uppercase tracking-[0.3em] text-text-secondary mb-8">{t(UI_TEXT.home.trustTitle)}</h2>
            <p className="text-3xl md:text-4xl font-light leading-tight">
              {t(UI_TEXT.home.trustIntro)}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-divider border border-divider overflow-hidden rounded-xl">
            {UI_TEXT.home.trustCards.map((card, i) => (
              <div key={i} className="bg-card p-10 md:p-16 flex flex-col justify-between hover:bg-bg-warm transition-colors group">
                <div>
                  <h3 className="text-xl md:text-2xl font-medium mb-6 tracking-tight">{t(card.title)}</h3>
                  <p className="text-text-secondary leading-relaxed text-base md:text-lg max-w-md">
                    {t(card.body)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — VISUAL NOTES PREVIEW */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl font-light tracking-tight mb-4">{t(UI_TEXT.visualNotes.title)}</h2>
              <p className="text-sm text-text-secondary max-w-md">{t(UI_TEXT.home.visualNotesPreview)}</p>
            </div>
            <Link to="/visual-notes" className="text-xs uppercase tracking-widest flex items-center group">
              View All <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {visualNotes.slice(0, 6).map((note) => (
              <VisualNoteCard key={note.id} note={note} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — ABOUT PREVIEW */}
      <section className="py-32 px-6 bg-bg-secondary">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-2xl md:text-3xl font-light leading-relaxed mb-12 whitespace-pre-line">
            {t(UI_TEXT.home.aboutPreview)}
          </p>
          <Link 
            to="/about" 
            className="inline-block bg-text-primary text-white px-10 py-4 rounded-full text-sm tracking-widest uppercase"
          >
            About Jina Lee
          </Link>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA */}
      <section className="py-48 px-6 text-center">
        <div className="container mx-auto">
          <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-8">{t(UI_TEXT.home.finalCtaTitle)}</h2>
          <p className="text-xl text-text-secondary mb-16 max-w-2xl mx-auto">
            {t(UI_TEXT.home.finalCtaDesc)}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link 
              to="/contact" 
              className="w-full md:w-auto bg-text-primary text-white px-12 py-5 rounded-full text-sm tracking-widest uppercase"
            >
              {t(UI_TEXT.nav.startProject)}
            </Link>
            <a 
              href="mailto:jalee.designer@gmail.com" 
              className="w-full md:w-auto border border-divider px-12 py-5 rounded-full text-sm tracking-widest uppercase hover:bg-bg-secondary transition-colors"
            >
              {t(UI_TEXT.home.emailDirectly)}
            </a>
          </div>
          
          <div className="mt-24 pt-12 border-t border-divider flex flex-col items-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-text-secondary">Jina Lee</span>
            <a href={`tel:${settings?.profile?.phone || '+82 10 7758 7502'}`} className="text-lg font-light">
              {settings?.profile?.phone || '+82 10 7758 7502'}
            </a>
            <a href="mailto:jalee.designer@gmail.com" className="text-lg font-light">jalee.designer@gmail.com</a>
          </div>
        </div>
      </section>
    </main>
  );
}
