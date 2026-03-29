import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '@/src/context/LanguageContext';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { UI_TEXT } from '@/src/data/content';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export default function WorkDetail() {
  const { slug } = useParams();
  const { t, language } = useLanguage();
  const { works } = usePortfolio();
  const project = works.find(w => w.slug === slug);

  if (!project) return <Navigate to="/404" />;

  const lang = language.toLowerCase();
  const title = project[`title_${lang}`] || project.title_en;
  const categoryRaw = project[`category_${lang}`] || project.category_en;
  const category = Array.isArray(categoryRaw) ? categoryRaw.join(', ') : categoryRaw;
  const shortDesc = project[`shortDesc_${lang}`] || project.shortDesc_en;
  const overview = project[`overview_${lang}`] || project.overview_en;
  const visualDirection = project[`visualDirection_${lang}`] || project.visualDirection_en;
  const motionHighlights = project[`motionHighlights_${lang}`] || project.motionHighlights_en;
  const deliverables = project[`deliverables_${lang}`] || project.deliverables_en || [];
  const role = project[`role_${lang}`] || project.role_en;
  const tags = project[`tags_${lang}`] || project.tags_en || [];
  const gallery = project.gallery || [];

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

  const embedUrl = getEmbedUrl(project.videoPreview);

  return (
    <main className="pt-20 pb-32">
      {/* Hero */}
      <section className="px-6 pt-24 pb-16">
        <div className="container mx-auto">
          <Link to="/works" className="inline-flex items-center text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors mb-12">
            <ArrowLeft size={14} className="mr-2" /> Back to Works
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
            <div className="lg:col-span-8">
              <span className="text-xs uppercase tracking-[0.3em] text-text-secondary mb-4 block">
                {category} — {project.year}
              </span>
              <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-tight">
                {title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-lg text-text-secondary leading-relaxed">
                {shortDesc}
              </p>
            </div>
          </div>

          <div className="aspect-video bg-bg-secondary overflow-hidden rounded-2xl mb-24 relative">
            {embedUrl ? (
              <iframe 
                src={embedUrl}
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : project.videoPreview ? (
              <video 
                src={project.videoPreview} 
                autoPlay 
                muted 
                loop 
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <img 
                src={project.thumbnail} 
                alt={title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            {/* Left Column: Details */}
            <div className="lg:col-span-4 space-y-16">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-6">{t(UI_TEXT.detail.overview)}</h4>
                <p className="text-sm leading-relaxed text-text-secondary whitespace-pre-line">{overview}</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-6">{t(UI_TEXT.detail.visualDirection)}</h4>
                <p className="text-sm leading-relaxed text-text-secondary whitespace-pre-line">{visualDirection}</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-6">{t(UI_TEXT.detail.motionHighlights)}</h4>
                <p className="text-sm leading-relaxed text-text-secondary whitespace-pre-line">{motionHighlights}</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-6">{t(UI_TEXT.detail.deliverables)}</h4>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {Array.isArray(deliverables) ? deliverables.join(', ') : deliverables}
                </p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-6">{t(UI_TEXT.detail.role)}</h4>
                <p className="text-sm leading-relaxed text-text-secondary">{role}</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-6">{t(UI_TEXT.detail.bestFor)}</h4>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag: string, i: number) => (
                    <span key={i} className="text-[10px] uppercase tracking-widest px-3 py-1.5 bg-bg-secondary text-text-secondary rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="pt-8 flex space-x-6">
                {project.behanceUrl && (
                  <a href={formatUrl(project.behanceUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">
                    Behance <ExternalLink size={12} className="ml-2" />
                  </a>
                )}
                {project.vimeoUrl && (
                  <a href={formatUrl(project.vimeoUrl)} target="_blank" rel="noopener noreferrer" className="flex items-center text-xs uppercase tracking-widest hover:text-text-secondary transition-colors">
                    Vimeo <ExternalLink size={12} className="ml-2" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Gallery */}
            <div className="lg:col-span-8 space-y-12">
               {gallery.length > 0 ? (
                 gallery.map((imgUrl: string, i: number) => (
                   <div key={i} className="bg-bg-secondary overflow-hidden rounded-lg">
                     <img 
                      src={imgUrl} 
                      alt={`${title} gallery ${i + 1}`} 
                      className="w-full h-auto object-contain"
                      referrerPolicy="no-referrer"
                     />
                   </div>
                 ))
               ) : (
                 /* Fallback placeholders if no gallery images */
                 [1,2,3].map(i => (
                   <div key={i} className="aspect-[16/10] bg-bg-secondary overflow-hidden rounded-lg">
                     <img 
                      src={`https://picsum.photos/seed/project${project.id}_${i}/1600/1000`} 
                      alt="" 
                      className="w-full h-full object-cover opacity-50"
                      referrerPolicy="no-referrer"
                     />
                   </div>
                 ))
               )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-48 mt-24 bg-bg-secondary text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-light leading-tight mb-12">
            {t(UI_TEXT.detail.cta)}
          </h2>
          <Link 
            to="/contact" 
            className="inline-block bg-text-primary text-white px-12 py-5 rounded-full text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            {t(UI_TEXT.nav.startProject)}
          </Link>
        </div>
      </section>
    </main>
  );
}
