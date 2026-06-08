import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Sparkles, Trophy, Star, Shield, HelpCircle, ArrowRight } from 'lucide-react';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Estimator from './components/Estimator';
import Scheduler from './components/Scheduler';
import Footer from './components/Footer';

// Data
import { FAQS } from './data';

export default function App() {
  const [estimatorData, setEstimatorData] = useState<{
    spaceType: string;
    budget: string;
    notes: string;
  } | null>(null);

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Smooth scroll helper matching standard modern parameters
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTransferToScheduler = (data: {
    spaceType: string;
    budget: string;
    notes: string;
  }) => {
    setEstimatorData(data);
    setTimeout(() => {
      scrollToSection('scheduler');
    }, 100);
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="bg-dark-bg min-h-screen text-white font-sans selection:bg-gold-400 selection:text-dark-bg selection:border-none antialiased">
      
      {/* Floating Header */}
      <Header
        onOpenScheduler={() => scrollToSection('scheduler')}
        onOpenEstimator={() => scrollToSection('estimator')}
        scrollToSection={scrollToSection}
      />

      {/* Main Blocks */}
      <Hero
        onOpenScheduler={() => scrollToSection('scheduler')}
        scrollToSection={scrollToSection}
      />

      {/* About Section */}
      <About />

      {/* Services Grid Section */}
      <Services />

      {/* Modern Bento Portfolio Matrix Section */}
      <Portfolio />

      {/* Prime Customer Value Accolades banner */}
      <section className="py-16 bg-gradient-to-r from-gold-900/10 via-gold-400/5 to-transparent border-t border-b border-gold-400/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="p-3.5 bg-gold-400/10 border border-gold-400/20 text-gold-400 rounded-2xl">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-heading font-extrabold text-sm sm:text-base uppercase tracking-wide">Ödüllü Mimari Dil</h4>
              <p className="text-gray-400 text-xs mt-1">2023-2025 yılları arasında 12 uluslararası tasarım ödülü ve altın standart.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="p-3.5 bg-gold-400/10 border border-gold-400/20 text-gold-400 rounded-2xl">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-heading font-extrabold text-sm sm:text-base uppercase tracking-wide">Prestige Curation</h4>
              <p className="text-gray-400 text-xs mt-1">Mermer ocaklarında bizzat seçilen plakalarla her detayın fiziksel takibi.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="p-3.5 bg-gold-400/10 border border-gold-400/20 text-gold-400 rounded-2xl">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-heading font-extrabold text-sm sm:text-base uppercase tracking-wide">Platinum Sürdürülebilirlik</h4>
              <p className="text-gray-400 text-xs mt-1">Gelecek kuşakları koruyan sıfır emisyonlu, LEED sertifikalı yapılar.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Dynamic Project Estimator Tool */}
      <Estimator onTransferToScheduler={handleTransferToScheduler} />

      {/* Appointment Scheduler / Styler Recommendation Engine Section */}
      <Scheduler
        initialData={estimatorData}
        onClearInitialData={() => setEstimatorData(null)}
      />

      {/* Investment FAQ Accordion Section */}
      <section id="faqs" className="py-24 sm:py-32 bg-dark-bg text-white relative overflow-hidden border-t border-dark-border">
        {/* Abstract side lighting */}
        <div className="absolute right-0 bottom-1/4 w-[380px] h-[380px] bg-gold-400/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 bg-gold-450/5 px-3 py-1 rounded-full border border-gold-450/20 text-gold-400 text-xs font-sans font-bold">
              <HelpCircle className="w-3.5 h-3.5" /> Sıkça Sorulan Sorular
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-4">
              Konsept ve Finansal Yol Haritası
            </h2>
            <p className="font-sans font-medium text-gray-400 text-xs sm:text-sm max-w-lg mx-auto">
              Birlikte tasarlayacağımız projenin aşamaları, uluslararası mevzuatlar ve mimari bütçelendirme hakkında merak edilenler.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div
                key={index}
                className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden transition-all duration-300 hover:border-gold-800/20"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 flex justify-between items-center gap-4 cursor-pointer outline-none group"
                >
                  <span className="font-heading font-bold text-sm sm:text-base text-gray-200 group-hover:text-gold-400 transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 group-hover:text-gold-400 shrink-0 transition-transform duration-300 ${
                      activeFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-dark-border/40 bg-dark-bg/25"
                    >
                      <p className="p-6 text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Quick contact trigger */}
          <div className="mt-12 text-center p-6 bg-dark-surface/50 border border-dark-border rounded-2xl max-w-2xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <h5 className="font-heading font-bold text-white text-sm sm:text-base">Aradığınız cevabı bulamadınız mı?</h5>
              <p className="text-xs text-gray-500 font-sans mt-0.5">Mimari ekibimiz her türlü konsept, bütçe ve yasal onay sorulanız için hazır.</p>
            </div>
            <button
              onClick={() => scrollToSection('scheduler')}
              className="bg-gold-400 hover:bg-gold-300 text-dark-bg font-sans font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              Ekiple Görüşün <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Main Footer Block */}
      <Footer />

    </div>
  );
}
