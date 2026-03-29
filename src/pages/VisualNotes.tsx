import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { UI_TEXT } from '@/src/data/content';
import VisualNoteCard from '@/src/components/VisualNoteCard';

export default function VisualNotes() {
  const { t } = useLanguage();
  const { visualNotes } = usePortfolio();

  return (
    <main className="pt-40 pb-32 px-6">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-light tracking-tight mb-8"
          >
            {t(UI_TEXT.visualNotes.title)}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-secondary leading-relaxed"
          >
            {t(UI_TEXT.visualNotes.intro)}
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
          {visualNotes.map((note, idx) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (idx % 4) * 0.1 }}
            >
              <VisualNoteCard note={note} />
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
