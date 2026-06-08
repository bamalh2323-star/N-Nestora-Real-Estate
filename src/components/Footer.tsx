import React from 'react';
import { Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-dark-surface border-t border-dark-border text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 relative z-10">
        
        {/* Upper Brand grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
          {/* Logo Block (5/12) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gold-400 flex items-center justify-center font-bold text-dark-bg font-heading">
                N
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading font-extrabold tracking-tight text-white">
                  Nestora
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gold-500 font-sans font-bold -mt-1">
                  Real Estate
                </span>
              </div>
            </div>
            <p className="font-sans font-medium text-xs sm:text-sm text-gray-400 leading-relaxed max-w-xs">
              Yenilikçi gayrimenkul çözümleri, sürdürülebilir yaşam alanları ve lüks portföy yönetimi sunan vizyoner gayrimenkul ajansı.
            </p>
          </div>

          {/* Links Quick block (4/12) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <h5 className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase mb-4">GAYRİMENKUL OFİSİ</h5>
              <ul className="space-y-2 font-sans font-medium text-xs text-gray-400">
                <li><a href="#about" className="hover:text-gold-400 transition-colors">Hakkımızda</a></li>
                <li><a href="#services" className="hover:text-gold-400 transition-colors">Hizmetlerimiz</a></li>
                <li><a href="#portfolio" className="hover:text-gold-400 transition-colors">Portföyümüz</a></li>
                <li><a href="#about" className="hover:text-gold-400 transition-colors">Süreç Yönetimi</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase mb-4">SÖZLEŞMELER</h5>
              <ul className="space-y-2 font-sans font-medium text-xs text-gray-400">
                <li><a href="#" className="hover:text-gold-400 transition-colors">Gizlilik Politikası</a></li>
                <li><a href="#" className="hover:text-gold-400 transition-colors">Kullanım Şartları</a></li>
                <li><a href="#" className="hover:text-gold-400 transition-colors">Kariyer / HR</a></li>
                <li><a href="#" className="hover:text-gold-400 transition-colors">Basın Kiti</a></li>
              </ul>
            </div>
          </div>

          {/* Contact specs block (4/12) */}
          <div className="md:col-span-4 space-y-4 font-sans font-medium text-gray-400 text-xs sm:text-sm">
            <h5 className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase">İLETİŞİM BİLGİLERİ</h5>
            
            <div className="flex gap-3 items-center">
              <Phone className="w-4 h-4 text-gold-400 shrink-0" />
              <span>+90 (212) 888 44 22</span>
            </div>
            <div className="flex gap-3 items-center">
              <Mail className="w-4 h-4 text-gold-400 shrink-0" />
              <span>contact@nestorarealestate.com</span>
            </div>
            <div className="flex gap-3 items-start">
              <MapPin className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
              <span>Levazım, Koru Sokağı No:2, Zorlu Center Ofis Alanları, Beşiktaş/İstanbul</span>
            </div>
          </div>
        </div>

        {/* Lower copyright bar */}
        <div className="pt-8 border-t border-dark-border flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] font-sans text-gray-500">
          <p>© {currentYear} BASMALH ALHAJJ. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-1.5 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" /> Sürdürülebilir Gelecek İnşa Ediyoruz
          </div>
        </div>

      </div>
    </footer>
  );
}
