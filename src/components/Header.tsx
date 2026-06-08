import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenScheduler: () => void;
  onOpenEstimator: () => void;
  scrollToSection: (id: string) => void;
}

export default function Header({ onOpenScheduler, onOpenEstimator, scrollToSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Hakkımızda', id: 'about' },
    { label: 'Hizmetlerimiz', id: 'services' },
    { label: 'Portföy', id: 'portfolio' },
    { label: 'Maliyet Hesaplayıcı', id: 'estimator' },
    { label: 'Yatırım Sıkça Sorulanlar', id: 'faqs' }
  ];

  return (
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-dark-bg/85 backdrop-blur-md py-4 border-b border-dark-border shadow-xl'
            : 'bg-transparent py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-gold-400 flex items-center justify-center font-bold text-dark-bg group-hover:bg-gold-300 transition-colors">
              N
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-heading font-extrabold tracking-tight text-white group-hover:text-gold-400 transition-all">
                Nestora
              </span>
              <span className="text-[9px] uppercase tracking-widest text-gold-500 font-sans font-bold -mt-1">
                Real Estate
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-sans font-medium tracking-wide text-gray-300 hover:text-gold-400 transition-all relative py-1 group cursor-pointer"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold-450 transition-all duration-300 group-hover:w-full bg-gold-400"></span>
              </button>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenEstimator}
              className="text-xs font-sans font-bold uppercase tracking-wider text-gold-400 hover:text-white transition-all cursor-pointer"
            >
              Hızlı Teklif
            </button>
            <button
              onClick={onOpenScheduler}
              className="bg-gold-400 hover:bg-gold-300 text-dark-bg font-sans font-bold text-sm tracking-wide px-5 py-2.5 rounded-lg active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-gold-500/10 hover:shadow-gold-500/25 cursor-pointer"
            >
              Danışmanlık Al
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={onOpenScheduler}
              className="bg-gold-400 hover:bg-gold-300 text-dark-bg p-2 rounded-lg text-xs font-bold cursor-pointer"
            >
              Danışmanlık
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 border border-dark-border rounded-lg text-gray-300 hover:text-gold-400 transition-all cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/80 backdrop-blur-lg lg:hidden flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-6 text-center max-w-sm mx-auto w-full">
              <span className="text-xs font-sans font-[800] uppercase tracking-widest text-gold-500">
                Menü
              </span>
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setTimeout(() => scrollToSection(item.id), 305);
                  }}
                  className="text-2xl font-heading font-semibold text-white hover:text-gold-400 transition-colors py-2 cursor-pointer"
                >
                  {item.label}
                </motion.button>
              ))}

              <div className="h-[1px] bg-dark-border my-6"></div>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setTimeout(onOpenEstimator, 305);
                }}
                className="border border-gold-400/30 text-gold-400 py-3 rounded-lg font-sans font-bold hover:bg-gold-400/10 transition-colors cursor-pointer"
              >
                Maliyet Hesaplayıcı
              </motion.button>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setTimeout(onOpenScheduler, 305);
                }}
                className="bg-gold-400 text-dark-bg py-3.5 rounded-lg font-sans font-bold shadow-lg shadow-gold-550/15 flex items-center justify-center gap-2 cursor-pointer"
              >
                Randevu Al <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
