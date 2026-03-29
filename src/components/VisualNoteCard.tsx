import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';

export default function VisualNoteCard({ note }: { note: any, key?: string | number }) {
  const { language } = useLanguage();

  return (
    <motion.div 
      className="group cursor-pointer"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
    >
      <div className="aspect-[4/5] overflow-hidden bg-bg-secondary mb-4 rounded-xl">
        <img 
          src={note.image} 
          alt={note[`title_${language.toLowerCase()}`] || note.title_en}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-[0.33, 1, 0.68, 1]"
          referrerPolicy="no-referrer"
        />
      </div>
      <h4 className="text-[11px] uppercase tracking-[0.15em] text-text-secondary group-hover:text-text-primary transition-colors">
        {note[`title_${language.toLowerCase()}`] || note.title_en}
      </h4>
    </motion.div>
  );
}
