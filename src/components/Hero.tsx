import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, Home, MapPin } from 'lucide-react';
import { HERO_IMAGE } from '../data';

interface HeroProps {
  onOpenScheduler: () => void;
  scrollToSection: (id: string) => void;
}

export default function Hero({ onOpenScheduler, scrollToSection }: HeroProps) {
  return (
    <section className="relative h-[95vh] lg:h-screen w-full flex items-center justify-start overflow-hidden">
      {/* Background Image Container with parallax/zoom animation */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img
            src={HERO_IMAGE}
            alt="Nestora Real Estate Modern Architectural Masterpiece at twilight"
            className="w-full h-full object-cover filtering-saturate"
          />
        </motion.div>
        {/* Modern dark overlay gradient blending sides and bottom to block visual jarring */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-black/30 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full mt-20">
        <div className="max-w-3xl">
          {/* Accent Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold-450 animate-pulse bg-gold-400"></span>
            <span className="text-[11px] font-sans font-[800] uppercase tracking-[0.25em] text-gold-400">
              Mimarlık ve Estetik Sanatı
            </span>
          </motion.div>

          {/* Majestic Typography with cascading translation delay */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-7xl text-white mb-6 leading-[1.1] tracking-tight">
            <motion.span
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="block"
            >
              İlham Veren ve
            </motion.span>
            <motion.span
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="block text-gold-400 font-bold"
            >
              Geleceğe Kalan Alanlar
            </motion.span>
          </h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-sans font-medium text-base sm:text-lg text-gray-300 mb-10 max-w-xl leading-relaxed"
          >
            Hayalleri zamansız mimari şaheserlere dönüştürüyoruz. Yenilikçi tasarımı, kusursuz işlevsellik ve sürdürülebilirlik ile harmanlayan ödüllü felsefemizi keşfedin.
          </motion.p>

          {/* Action Trigger Group */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onOpenScheduler}
              className="group bg-gold-400 hover:bg-gold-300 text-dark-bg font-sans font-[700] text-sm sm:text-base tracking-wide px-8 py-4.5 rounded-xl cursor-pointer hover:shadow-2xl hover:shadow-gold-550/20 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              Ücretsiz Danışmanlık Planla
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="px-8 py-4.5 rounded-xl border border-white/20 hover:border-gold-400 text-white hover:text-gold-400 bg-white/5 backdrop-blur-sm transition-all text-sm font-sans font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              Portföyümüzü Gezin
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative Quick Specifications at bottom corner */}
      <div className="absolute bottom-8 right-6 md:right-12 z-20 hidden xl:flex flex-col gap-3 bg-dark-surface/50 backdrop-blur-md p-5 border border-dark-border rounded-xl max-w-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gold-400/10 text-gold-400">
            <Home className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-sans tracking-wide text-gray-400">Baş Yapıt Konsepti</p>
            <p className="text-xs font-semibold text-white">Forest Escape, Tahoe CA</p>
          </div>
        </div>
        <div className="flex items-center gap-3 pt-2 border-t border-white/10">
          <div className="p-2 rounded-lg bg-gold-400/10 text-gold-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-sans tracking-wide text-gray-400">Ödül Derecesi</p>
            <p className="text-xs font-semibold text-white">IDA 2024 Gold Architecture Award</p>
          </div>
        </div>
      </div>
    </section>
  );
}
