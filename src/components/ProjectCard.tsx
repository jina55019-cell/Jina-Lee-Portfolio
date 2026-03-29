import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { cn } from '@/src/lib/utils';

interface ProjectCardProps {
  project: any;
  large?: boolean;
  key?: string | number;
}

export default function ProjectCard({ project, large = false }: ProjectCardProps) {
  const { t, language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link 
      to={`/works/${project.slug}`}
      className={cn(
        "group block relative overflow-hidden bg-card",
        large ? "col-span-1 lg:col-span-2" : "col-span-1"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[16/10] overflow-hidden relative rounded-2xl">
        <motion.img 
          src={project.thumbnail} 
          alt={project[`title_${language.toLowerCase()}`] || project.title_en}
          className="w-full h-full object-cover"
          animate={{ 
            scale: isHovered ? 1.08 : 1,
            filter: isHovered ? 'brightness(1.1)' : 'brightness(1)'
          }}
          transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
        />
        
        {/* Video Preview on Hover */}
        {project.videoPreview && (
          <motion.div 
            className="absolute inset-0 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <video 
              src={project.videoPreview} 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}

        <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500" />
      </div>

      <div className="py-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-medium tracking-tight group-hover:text-text-secondary transition-colors">
            {project[`title_${language.toLowerCase()}`] || project.title_en}
          </h3>
          <span className="text-[10px] uppercase tracking-widest text-text-secondary mt-1.5">
            {project.year}
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-xs uppercase tracking-widest text-text-secondary">
            {Array.isArray(project[`category_${language.toLowerCase()}`] || project.category_en) 
              ? (project[`category_${language.toLowerCase()}`] || project.category_en).join(', ') 
              : (project[`category_${language.toLowerCase()}`] || project.category_en)}
          </span>
          <span className="w-1 h-1 rounded-full bg-divider" />
          <p className="text-xs text-text-secondary line-clamp-1">
            {project[`shortDesc_${language.toLowerCase()}`] || project.shortDesc_en}
          </p>
        </div>
      </div>
    </Link>
  );
}
