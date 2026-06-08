import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Layers, Users } from 'lucide-react';

export default function About() {
  const stats = [
    {
      value: '25+',
      label: 'Yıllık Deneyim',
      sub: 'Mimari Mükemmeliyet',
      icon: <Award className="w-5 h-5 text-gold-400" />
    },
    {
      value: '500+',
      label: 'Tamamlanan Proje',
      sub: 'Konut & Ticari Kompleks',
      icon: <Layers className="w-5 h-5 text-gold-400" />
    },
    {
      value: '98%',
      label: 'Müşteri Memnuniyeti',
      sub: 'Tekrar Eden Çalışmalar',
      icon: <Users className="w-5 h-5 text-gold-400" />
    },
    {
      value: '15+',
      label: 'Global Konum',
      sub: 'Uluslararası Ofis & Tasarım',
      icon: <ShieldCheck className="w-5 h-5 text-gold-400" />
    }
  ];

  const partners = ['CNBC Real Estate', 'ArchDaily Prestige', 'LEED Platinum', 'RIBA Global', 'Arconic Structural'];

  return (
    <section id="about" className="py-24 sm:py-32 bg-dark-bg text-white relative overflow-hidden">
      {/* Background radial soft light flair */}
      <div className="absolute right-0 top-1/4 w-[400px] h-[400px] bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Text Left Column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-4"
            >
              <div className="h-[1px] w-8 bg-gold-400"></div>
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-gold-400">
                Lider Tasarım Atölyesi
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight tracking-tight"
            >
              Öncü Çözümler Sunan Mimarlık Ajansı
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans font-medium text-gray-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl"
            >
              Nestora Real Estate olarak, mimarinin yalnızca yapılardan ibaret olmadığına inanıyoruz; tasarım, insanın çevresiyle kurduğu bağı ve ruh halini şekillendirme sanatıdır. Uzman ekibimiz, sürdürülebilir malzemeleri ve fütüristik mühendislik parametrelerini kullanarak üst düzey konutlardan lüks ticari plazalara kadar her projeyi bir sanat eserine dönüştürür.
            </motion.p>

            {/* Partner Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12"
            >
              <p className="text-[10px] uppercase tracking-widest font-sans font-extrabold text-gray-500 mb-5">
                ONAYLANMIŞ YAYINLAR VE ORTAKLIKLAR
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-4 items-center">
                {partners.map((p, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-heading font-[800] tracking-wider text-gray-400 hover:text-gold-400 transition-colors duration-200 cursor-default"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats Right Column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:mt-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark-surface border border-dark-border hover:border-gold-800/40 p-6 rounded-2xl flex flex-col justify-between transition-all group hover:-translate-y-1 shadow-md hover:shadow-xl hover:shadow-gold-950/5 relative overflow-hidden"
              >
                {/* Visual subtle card pattern */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-gold-450/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex justify-between items-start mb-6">
                  <span className="font-heading font-extrabold text-3xl sm:text-4xl text-gold-400 tracking-tight group-hover:scale-105 transition-transform duration-300">
                    {stat.value}
                  </span>
                  <div className="p-2 bg-dark-bg border border-dark-border rounded-lg text-gold-400">
                    {stat.icon}
                  </div>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-base text-white tracking-wide mb-1">
                    {stat.label}
                  </h4>
                  <p className="text-xs font-sans font-medium text-gray-400">
                    {stat.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
