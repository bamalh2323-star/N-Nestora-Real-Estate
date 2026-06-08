import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Calendar, MapPin, Minimize2, CheckCircle2, Award, ChevronRight, X } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Workspace' | 'Hospitality' | 'Residential' | 'Luxury Stay'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { key: 'All', label: 'Tüm Projeler' },
    { key: 'Workspace', label: 'Çalışma Alanları' },
    { key: 'Hospitality', label: 'Sosyal Alanlar' },
    { key: 'Residential', label: 'Konutlar' },
    { key: 'Luxury Stay', label: 'Lüks Oteller' }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-dark-bg text-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute right-0 bottom-0 w-[450px] h-[450px] bg-gold-400/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[1px] w-8 bg-gold-400"></div>
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-gold-400">
                Pioneering Design
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Seçkin Proje Portföyümüz
            </h2>
          </div>
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2.5 bg-dark-surface p-2 rounded-2xl border border-dark-border">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveFilter(cat.key as any)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-sans font-bold transition-all duration-300 cursor-pointer ${
                  activeFilter === cat.key
                    ? 'bg-gold-400 text-dark-bg shadow-lg shadow-gold-500/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Board Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto">
          {/* Loop over filtered projects in Bento positions */}
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              // We'll vary the grid column spans according to bento specifications to match original aesthetics
              // New York Office: col-span-4 / 12 (Vertical profile)
              // Others: shared inside 8 columns (Commercial: aspect-video, Private: aspect-tall, Hotel: aspect-video)
              let gridClasses = 'md:col-span-6';
              if (project.id === 'new-york-office') {
                gridClasses = 'md:col-span-4 aspect-[3/4.5]';
              } else if (project.id === 'private-house') {
                gridClasses = 'md:col-span-4 aspect-[3/4.5]';
              } else {
                gridClasses = 'md:col-span-8 aspect-video';
              }

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6 }}
                  onClick={() => setSelectedProject(project)}
                  className={`relative group rounded-3xl overflow-hidden cursor-pointer shadow-xl border border-dark-border hover:border-gold-800/30 min-h-[320px] ${gridClasses}`}
                >
                  {/* Image component */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  
                  {/* Gradient bottom fogging for text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent opacity-90 transition-opacity" />
                  
                  {/* Hover structural grid backdrop */}
                  <div className="absolute inset-0 bg-dark-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Corner tag metadata */}
                  <div className="absolute top-4 right-4 bg-dark-bg/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 text-[10px] font-sans font-bold tracking-widest text-gold-400">
                    <Calendar className="w-3.5 h-3.5 text-gold-400" /> {project.year}
                  </div>

                  {/* Text details */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 z-10">
                    <span className="text-[10px] uppercase font-sans font-extrabold tracking-[0.25em] text-gold-400 mb-1.5 block">
                      {project.category}
                    </span>
                    <h4 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-2 leading-tight tracking-tight group-hover:text-gold-300 transition-colors">
                      {project.title}
                    </h4>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-300 font-sans font-medium line-clamp-1">
                      <MapPin className="w-4 h-4 text-gray-500" /> {project.location}
                    </div>

                    <div className="mt-4 overflow-hidden h-0 group-hover:h-8 transition-all duration-300 flex items-center">
                      <span className="text-xs text-gold-400 font-sans font-bold flex items-center gap-1">
                        Projeyi İncele <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Expand Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            ></motion.div>

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-5xl bg-dark-surface border border-dark-border rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[92vh]"
            >
              {/* Close Sticky Icon */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 z-20 p-2.5 text-white bg-dark-bg/60 hover:bg-gold-400 hover:text-dark-bg border border-white/10 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto w-full flex flex-col">
                {/* Immersive Header Image */}
                <div className="relative h-[250px] sm:h-[350px] w-full">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-black/40" />
                  
                  <div className="absolute bottom-6 left-6 p-4">
                    <span className="text-[10px] uppercase font-sans font-[800] tracking-widest text-gold-450 bg-gold-400/10 border border-gold-450/20 px-3 py-1 rounded-lg text-gold-400">
                      Projelerimiz / {selectedProject.category}
                    </span>
                    <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mt-1 leading-tight tracking-tight">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Split Info Content */}
                <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Block description & specs */}
                  <div className="lg:col-span-7">
                    <h4 className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase mb-3">
                      PROJE ÖZETİ VE VİZYON
                    </h4>
                    <p className="font-sans font-medium text-sm sm:text-base text-gray-305 text-gray-300 leading-relaxed mb-6">
                      {selectedProject.description}
                    </p>

                    <h4 className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase mb-4">
                      ÖNE ÇIKAN SIFIR-HATA HİGHLIGHT METRİKLERİ
                    </h4>
                    <div className="space-y-3">
                      {selectedProject.highlights.map((hlt, idx) => (
                        <div key={idx} className="flex gap-3 items-start bg-dark-bg/40 p-4 border border-dark-border/40 rounded-xl">
                          <CheckCircle2 className="w-5 h-5 text-gold-450 mt-0.5 shrink-0 text-gold-400" />
                          <span className="text-xs sm:text-sm text-gray-200 font-sans font-medium">
                            {hlt}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Block specs list */}
                  <div className="lg:col-span-5 bg-dark-bg border border-dark-border p-6 rounded-2xl flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase mb-4">
                        TEKNİK ÖLÇEKLENDİRME VE MATRİKS
                      </h4>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between items-center py-2.5 border-b border-dark-border/60">
                          <span className="text-xs text-gray-400 font-medium">Yıl</span>
                          <span className="text-sm text-white font-semibold font-heading">{selectedProject.year}</span>
                        </div>
                        <div className="flex justify-between items-center py-2.5 border-b border-dark-border/60">
                          <span className="text-xs text-gray-400 font-medium">Lokasyon</span>
                          <span className="text-sm text-white font-semibold flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-gold-400" /> {selectedProject.location}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-2.5 border-b border-dark-border/60">
                          <span className="text-xs text-gray-400 font-medium">Alan Ölçüsü</span>
                          <span className="text-sm text-white font-semibold font-heading">{selectedProject.squareFeet}</span>
                        </div>
                        <div className="flex justify-between items-center py-2.5 border-b border-dark-border/60">
                          <span className="text-xs text-gray-400 font-medium">Yatırımcı / İştirakçi</span>
                          <span className="text-sm text-white font-semibold">{selectedProject.client}</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <h5 className="text-[10px] font-sans font-extrabold tracking-widest text-gray-500 uppercase mb-3">
                          KULLANILAN PREMIUM MALZEME DEPOSU
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.materials.map((mat, idx) => (
                            <span key={idx} className="text-xs font-sans font-medium bg-dark-surface border border-dark-border text-gold-400 px-3 py-1 rounded-lg">
                              {mat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-dark-border/40 text-center">
                      <p className="text-[10px] uppercase font-sans tracking-widest text-gray-500 mb-2">BÖLGE DENETİM STANDARDI</p>
                      <div className="inline-flex items-center gap-2 text-xs font-bold text-gray-300">
                        <Award className="w-4 h-4 text-gold-400" /> Üst Düzey LEED Platinum Standartları
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
