import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { UI_TEXT, SERVICES_DATA } from '@/src/data/content';
import { Link } from 'react-router-dom';
import { usePortfolio } from '@/src/context/PortfolioContext';

export default function Services() {
  const { t, language } = useLanguage();
  const { services: contextServices, loading } = usePortfolio();

  if (loading) {
    return (
      <main className="pt-40 pb-32 px-6 min-h-screen flex items-center justify-center">
        <div className="text-sm uppercase tracking-widest opacity-50">Loading...</div>
      </main>
    );
  }

  // Use services from context if available, otherwise fallback to default data
  const displayServices = contextServices.length > 0 ? contextServices.map(s => ({
    id: s.id,
    title: { en: s.title_en, kr: s.title_kr },
    desc: { en: s.desc_en, kr: s.desc_kr },
    image: s.image
  })) : SERVICES_DATA.map(s => ({
    ...s,
    title_en: s.title.en,
    title_kr: s.title.kr,
    desc_en: s.desc.en,
    desc_kr: s.desc.kr
  }));

  return (
    <main className="pt-40 pb-32 px-6">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-light tracking-tight mb-8"
          >
            {t(UI_TEXT.services.title)}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-secondary leading-relaxed"
          >
            {t(UI_TEXT.services.intro)}
          </motion.p>
        </div>

        <div className="space-y-32">
          {displayServices.map((service, idx) => (
            <motion.div 
              key={service.id || idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              <div className="lg:col-span-1">
                <span className="text-xs text-text-secondary/40 font-mono">0{idx + 1}</span>
              </div>
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-light mb-6">
                  {language === 'EN' ? (service.title_en || service.title?.en) : (service.title_kr || service.title?.kr)}
                </h2>
                <p className="text-lg text-text-secondary leading-relaxed">
                  {language === 'EN' ? (service.desc_en || service.desc?.en) : (service.desc_kr || service.desc?.kr)}
                </p>
              </div>
              <div className="lg:col-span-6 aspect-video bg-bg-secondary overflow-hidden rounded-2xl group">
                <img 
                  src={service.image || `https://picsum.photos/seed/service${idx}/1200/800`} 
                  alt="" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-48 py-32 border-t border-divider text-center">
          <h2 className="text-3xl font-light mb-12">Ready to start a project?</h2>
          <Link 
            to="/contact" 
            className="inline-block bg-text-primary text-white px-12 py-5 rounded-full text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all"
          >
            {t(UI_TEXT.nav.startProject)}
          </Link>
        </div>
      </div>
    </main>
  );
}
