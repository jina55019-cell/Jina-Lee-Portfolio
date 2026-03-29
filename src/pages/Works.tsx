import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { UI_TEXT } from '@/src/data/content';
import ProjectCard from '@/src/components/ProjectCard';
import { cn } from '@/src/lib/utils';

export default function Works() {
  const { t } = useLanguage();
  const { works } = usePortfolio();
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: t(UI_TEXT.works.filters.all) },
    { id: 'Product Ads', label: t(UI_TEXT.works.filters.productAds) },
    { id: 'Tutorials', label: t(UI_TEXT.works.filters.tutorials) },
    { id: 'Motion Graphics', label: t(UI_TEXT.works.filters.motionGraphics) },
    { id: 'Interviews', label: t(UI_TEXT.works.filters.interviews) },
    { id: 'Color Grading', label: t(UI_TEXT.works.filters.colorGrading) },
    { id: 'AI Assisted', label: t(UI_TEXT.works.filters.aiAssisted) },
    { id: 'Short-form', label: t(UI_TEXT.works.filters.shortForm) },
    { id: 'Beauty', label: t(UI_TEXT.works.filters.beauty) },
    { id: 'Lifestyle', label: t(UI_TEXT.works.filters.lifestyle) },
    { id: 'Product', label: t(UI_TEXT.works.filters.product) },
    { id: 'Editorial', label: t(UI_TEXT.works.filters.editorial) },
    { id: 'featured', label: t(UI_TEXT.works.filters.featured) },
  ];

  const filteredWorks = works.filter(work => {
    if (filter === 'all') return true;
    if (filter === 'featured') return work.featured;
    
    // Check category
    if (Array.isArray(work.category_en)) {
      if (work.category_en.includes(filter)) return true;
    } else if (work.category_en === filter) {
      return true;
    }
    
    // Check tags
    if (work.tags_en && Array.isArray(work.tags_en)) {
      return work.tags_en.includes(filter);
    }
    
    return false;
  });

  return (
    <main className="pt-40 pb-32 px-6">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-light tracking-tight mb-8"
          >
            {t(UI_TEXT.works.title)}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-secondary leading-relaxed mb-4"
          >
            {t(UI_TEXT.works.intro)}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-text-secondary/60 uppercase tracking-widest"
          >
            {t(UI_TEXT.works.helper)}
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-16">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "px-6 py-2.5 rounded-full text-xs tracking-widest uppercase transition-all border",
                filter === f.id 
                  ? "bg-text-primary text-white border-text-primary" 
                  : "bg-transparent text-text-secondary border-divider hover:border-text-secondary"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
