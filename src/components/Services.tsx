import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, X, ShieldAlert, Sparkles, Sliders, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-24 sm:py-32 bg-dark-surface-low relative overflow-hidden">
      {/* Visual abstract details, glowing nodes */}
      <div className="absolute left-0 top-1/2 w-[350px] h-[350px] bg-gold-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[1px] w-8 bg-gold-400"></div>
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-gold-400">
                Sunduğumuz Hizmetler
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
              Mükemmeliyet Alanlarımız
            </h2>
          </div>
          <p className="font-sans font-medium text-gray-300 text-sm max-w-sm leading-relaxed">
            Şematik taslaktan anahtar teslim uygulamaya kadar, her mimari disiplinde mutlak kalite ve malzeme disiplini sunuyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((srv, index) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedService(srv)}
              className="group cursor-pointer bg-dark-surface border border-dark-border hover:border-gold-400/40 rounded-2xl overflow-hidden shadow-lg transition-all flex flex-col justify-between h-full"
            >
              <div>
                {/* Image Showcase */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Floating Number */}
                  <div className="absolute top-4 left-4 bg-dark-bg/80 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 text-gold-400 font-heading font-extrabold text-xs">
                    {srv.num}
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-xs font-sans font-bold text-gold-450 uppercase tracking-widest flex items-center gap-1.5 text-gold-400">
                      Detayları Gör <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading font-bold text-xl text-white group-hover:text-gold-400 transition-colors mb-3">
                    {srv.title}
                  </h3>
                  <p className="font-sans font-medium text-xs sm:text-sm text-gray-400 leading-relaxed line-clamp-3">
                    {srv.shortDesc}
                  </p>
                </div>
              </div>

              {/* Action Ribbon */}
              <div className="px-6 pb-6 pt-2 flex justify-between items-center border-t border-dark-border/50 group-hover:bg-gold-400/5 transition-all">
                <span className="text-[10px] uppercase font-sans font-[800] tracking-wider text-gray-500 group-hover:text-gold-400">
                  Uygulama Alanları
                </span>
                <div className="w-8 h-8 rounded-full bg-dark-bg border border-dark-border group-hover:bg-gold-400 group-hover:text-dark-bg flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Details Drawer modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            ></motion.div>

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 35 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-dark-surface border border-dark-border rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-auto max-h-[90vh] md:max-h-none overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-20 p-2 text-white bg-dark-bg/60 hover:bg-gold-400 hover:text-dark-bg border border-white/10 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Banner Left Column */}
              <div className="w-full md:w-1/2 relative min-h-[250px] md:min-h-full">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                
                <div className="absolute bottom-6 left-6 p-4">
                  <span className="text-xs font-sans font-bold uppercase tracking-[0.25em] text-gold-400">
                    Özel Uzmanlık Hizmeti {selectedService.num}
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mt-1">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Text / Specification Details Right Column */}
              <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/10 text-gold-400 border border-gold-405/20 text-xs font-sans font-bold rounded-lg mb-6">
                    <Sparkles className="w-4 h-4 text-gold-400" /> Platinum Standart
                  </div>
                  
                  <h4 className="text-xs uppercase font-sans font-extrabold tracking-widest text-gray-500 mb-2">
                    HİZMET KAPSAMI & GENEL BAKIŞ
                  </h4>
                  <p className="font-sans font-medium text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                    {selectedService.longDesc}
                  </p>

                  <h4 className="text-xs uppercase font-sans font-extrabold tracking-widest text-gray-500 mb-4">
                    BAŞLICA UYGULAMA METRİKLERİMİZ
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5 mb-8">
                    {selectedService.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <div className="p-1 rounded-full bg-gold-400/10 text-gold-400 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-sm text-gray-200 font-sans font-semibold">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-dark-border flex flex-col sm:flex-row items-center gap-4">
                  <div className="text-center sm:text-left">
                    <p className="text-[10px] uppercase font-sans tracking-wider text-gray-500">Ortalama Başlangıç Süresi</p>
                    <p className="text-xs font-bold text-white">Planlamadan Sonra 2-4 Hafta</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      // Trigger contact/schedule scroll
                      const el = document.getElementById('scheduler');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto ml-auto bg-gold-400 hover:bg-gold-300 text-dark-bg font-sans font-bold text-sm px-6 py-3 rounded-xl transition-all cursor-pointer text-center"
                  >
                    Proje Danışmanlığı Başlat
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
