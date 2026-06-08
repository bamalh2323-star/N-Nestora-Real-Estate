import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, ArrowRight, Layers, DollarSign, Calendar, Sparkles, LucideIcon } from 'lucide-react';

interface EstimatorProps {
  onTransferToScheduler: (data: {
    spaceType: string;
    budget: string;
    notes: string;
  }) => void;
}

export default function Estimator({ onTransferToScheduler }: EstimatorProps) {
  const [projectType, setProjectType] = useState<'Villa' | 'Office' | 'Resort' | 'Interior'>('Villa');
  const [area, setArea] = useState<number>(350); // in sqm
  const [luxuryTier, setLuxuryTier] = useState<'Prestige' | 'AvantGarde' | 'Legacy'>('AvantGarde');

  // Real-time computation states
  const [estimates, setEstimates] = useState({
    minLimit: 0,
    maxLimit: 0,
    designMonths: 0,
    buildMonths: 0,
    materials: [] as string[]
  });

  const typesConfig = {
    Villa: { label: 'Lüks Müstakil Villa / Malikhane', baseCost: 1800, designScale: 4, buildScale: 12 },
    Office: { label: 'A-Tipi Şirket Ofisi / Genel Merkez', baseCost: 1400, designScale: 5, buildScale: 14 },
    Resort: { label: 'Ekolojik Otel / Wellness Spa Atölyesi', baseCost: 2605, designScale: 7, buildScale: 18 },
    Interior: { label: 'Bespoke İç Mimarlık & Restorasyon', baseCost: 950, designScale: 3, buildScale: 6 }
  };

  const tiersConfig = {
    Prestige: { label: 'Prestige Serisi', multiplier: 1.0, desc: 'Lüks ve modern malzemeler, yüksek standart mühendislik.' },
    AvantGarde: { label: 'Avant-garde', multiplier: 1.45, desc: 'Akıllı otomasyon sistemleri, özel cephe panelleri.' },
    Legacy: { label: 'Elite Legacy', multiplier: 1.95, desc: 'Nadir mermerler, el işçiliği, sıfır-karbon LEED Platinum.' }
  };

  useEffect(() => {
    const config = typesConfig[projectType];
    const tier = tiersConfig[luxuryTier];
    
    const baseCostCalc = area * config.baseCost * tier.multiplier;
    const minLimit = Math.round(baseCostCalc * 0.9);
    const maxLimit = Math.round(baseCostCalc * 1.15);

    // Timeline durations based on size
    const areaMultiplier = 1 + (area - 100) / 1000;
    const designMonths = Math.max(2, Math.round(config.designScale * areaMultiplier));
    const buildMonths = Math.max(4, Math.round(config.buildScale * areaMultiplier));

    // Dynamic materials recommendation
    let materials: string[] = [];
    if (projectType === 'Villa') {
      materials = luxuryTier === 'Legacy' 
        ? ['Nadir Carrara Mermeri', 'Termal Batı Sediri', 'Üç Camlı Isı Yalıtımlı Çözümler']
        : ['Doğal Bazalt Taşları', 'Füme Meşe Parkeler', 'Özel Çelik Karkas Profiller'];
    } else if (projectType === 'Interior') {
      materials = ['Bespoke Ahşap Cidar', 'Akustik Tavan Panelleri', 'Satineli Pirinç Derzler'];
    } else if (projectType === 'Resort') {
      materials = ['Doğal Kayrak Taş kaplama', 'Sürdürülebilir Kereste', 'Yeşil Çatı Flora Katmanları'];
    } else {
      materials = ['Alüminyum Kompozit Cephe', 'Akıllı Cam Sistemleri', 'Hava Kanallı Akustik Levhalar'];
    }

    setEstimates({ minLimit, maxLimit, designMonths, buildMonths, materials });
  }, [projectType, area, luxuryTier]);

  const handleApplyEstimate = () => {
    const formattedBudget = `${estimates.minLimit.toLocaleString('tr-TR')} - ${estimates.maxLimit.toLocaleString('tr-TR')} €`;
    const notesStr = `Yatırım maliyet hesaplayıcısı kullanılarak oluşturulmuş teklif: ${area} m² alan için ${tiersConfig[luxuryTier].label} standartlarında ${typesConfig[projectType].label}. Tahmini Tasarım: ${estimates.designMonths} ay, İnşaat: ${estimates.buildMonths} ay.`;
    
    onTransferToScheduler({
      spaceType: typesConfig[projectType].label,
      budget: formattedBudget,
      notes: notesStr
    });
  };

  return (
    <section id="estimator" className="py-24 sm:py-32 bg-dark-surface-low relative overflow-hidden text-white border-t border-b border-dark-border">
      {/* Abstract light grid design */}
      <div className="absolute left-1/4 bottom-0 w-[500px] h-[350px] bg-gold-400/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4 bg-gold-450/5 px-3 py-1 rounded-full border border-gold-400/20 text-gold-400 text-xs font-sans font-extrabold tracking-wider">
            <Calculator className="w-3.5 h-3.5" /> Akıllı Yatırım Ölçer
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 tracking-tight leading-tight">
            Projenizi Birlikte Planlayalım
          </h2>
          <p className="font-sans font-medium text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Metrekare, mimari segment ve beklentilerinizi seçerek saniyeler içinde bütçe ve zaman çizelgesi projeksiyonlarını hesaplayın.
          </p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Controls Left Column (7/12) */}
          <div className="lg:col-span-7 bg-dark-surface border border-dark-border p-6 sm:p-10 rounded-3xl flex flex-col justify-between shadow-xl">
            <div>
              {/* Step 1: Project Type selection */}
              <div className="mb-8">
                <label className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase block mb-4">
                  1. PROJE KONSEPT TİPİ
                </label>
                <div className="grid grid-cols-2 gap-3.5">
                  {(Object.keys(typesConfig) as Array<keyof typeof typesConfig>).map((type) => (
                    <button
                      key={type}
                      onClick={() => setProjectType(type)}
                      className={`p-4 rounded-xl border font-sans font-bold text-xs sm:text-sm text-left transition-all duration-300 relative cursor-pointer ${
                        projectType === type
                          ? 'bg-gold-400/10 border-gold-400 text-gold-400 shadow-md shadow-gold-550/5'
                          : 'bg-dark-bg border-dark-border/80 text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {typesConfig[type].label.split(' / ')[0]}
                      {projectType === type && (
                        <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-gold-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Slider for square footage */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase">
                    2. TOPLAM KULLANIM ALANI
                  </label>
                  <span className="font-heading font-extrabold text-lg text-gold-400 tracking-tight">
                    {area} m²
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="25"
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full accent-gold-400 cursor-pointer h-1.5 bg-dark-bg rounded-lg appearance-none"
                />
                <div className="flex justify-between text-[10px] text-gray-500 font-sans mt-2">
                  <span>50 m²</span>
                  <span>1.000 m²</span>
                  <span>2.500 m²</span>
                  <span>5.000 m²</span>
                </div>
              </div>

              {/* Step 3: Luxury tier specifications */}
              <div className="mb-6">
                <label className="text-xs font-sans font-extrabold tracking-widest text-gray-500 uppercase block mb-4">
                  3. MALZEME VE DONANIM SEGMENTİ
                </label>
                <div className="space-y-3.5">
                  {(Object.keys(tiersConfig) as Array<keyof typeof tiersConfig>).map((tierKey) => {
                    const t = tiersConfig[tierKey];
                    return (
                      <div
                        key={tierKey}
                        onClick={() => setLuxuryTier(tierKey)}
                        className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex justify-between items-center ${
                          luxuryTier === tierKey
                            ? 'bg-gold-500/10 border-gold-400 text-gold-400'
                            : 'bg-dark-bg border-dark-border/85 text-gray-400 hover:text-white'
                        }`}
                      >
                        <div className="pr-4">
                          <p className="font-sans font-extrabold text-xs sm:text-sm text-white group-hover:text-gold-400 tracking-wide">
                            {t.label}
                          </p>
                          <p className="text-xs font-sans font-medium text-gray-400 mt-0.5 leading-relaxed">
                            {t.desc}
                          </p>
                        </div>
                        <span className="font-heading font-extrabold text-sm text-gold-400 uppercase shrink-0">
                          x{t.multiplier}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Forecast Output Showcase Right Column (5/12) */}
          <div className="lg:col-span-5 bg-dark-bg border-2 border-gold-400/20 p-6 sm:p-10 rounded-3xl flex flex-col justify-between shadow-2xl relative overflow-hidden">
            {/* Visual background logo flair */}
            <div className="absolute -bottom-16 -right-16 w-32 h-32 bg-gold-430/5 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-gold-400" />
                <span className="text-xs font-sans font-[800] uppercase tracking-widest text-gold-400">
                  MATRİKS PROJEKSİYON RAPORU
                </span>
              </div>

              {/* Value Bounds Card */}
              <div className="bg-dark-surface/65 border border-dark-border/80 p-6 rounded-2xl mb-8">
                <p className="text-[10px] uppercase font-sans tracking-wider text-gray-400">MÜHENDİSLİK TABANLI YATIRIM BANDI</p>
                <div className="flex items-baseline gap-1 mt-2 mb-1">
                  <span className="text-2xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                    {estimates.minLimit.toLocaleString('tr-TR')}
                  </span>
                  <span className="text-gray-400 font-sans font-medium text-sm px-1">ile</span>
                  <span className="text-2xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
                    {estimates.maxLimit.toLocaleString('tr-TR')}
                  </span>
                  <span className="text-gold-400 font-bold ml-1.5 text-lg sm:text-xl">€</span>
                </div>
                <p className="text-xs font-sans text-gray-500 mt-2 leading-relaxed">
                  *KDV hariçtir. Bu değer, planlama, özel konsept mimarlığı, ruhsat süreçleri ve anahtar teslim karkas/ince yapı imalatını kapsar.
                </p>
              </div>

              {/* Time Phase Split */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-dark-surface/50 border border-dark-border/50 p-4 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-450 mb-1">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-[10px] uppercase font-sans tracking-wider text-gray-400">PLANLAMA SAFHASI</span>
                  </div>
                  <p className="font-heading font-extrabold text-xl text-white">
                    {estimates.designMonths} <span className="text-xs font-sans text-gray-400">Ay</span>
                  </p>
                </div>
                <div className="bg-dark-surface/50 border border-dark-border/50 p-4 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-450 mb-1">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-[10px] uppercase font-sans tracking-wider text-gray-400">İNŞAAT SÜRECİ</span>
                  </div>
                  <p className="font-heading font-extrabold text-xl text-white">
                    {estimates.buildMonths} <span className="text-xs font-sans text-gray-400">Ay</span>
                  </p>
                </div>
              </div>

              {/* Suggested Premium Materials */}
              <div className="mb-4">
                <span className="text-[10px] uppercase font-sans tracking-widest text-gray-500 block mb-3 font-extrabold">ÖNERİLEN PREMIUM YAPISAL MALZEMELER</span>
                <div className="flex flex-wrap gap-2">
                  {estimates.materials.map((m, idx) => (
                    <span key={idx} className="bg-dark-surface border border-dark-border text-xs font-sans font-medium text-gray-300 px-3.5 py-1.5 rounded-lg">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Application CTAs */}
            <div className="mt-8">
              <button
                onClick={handleApplyEstimate}
                className="w-full bg-gold-450 hover:bg-gold-300 text-dark-bg font-sans font-bold text-sm sm:text-base p-4 rounded-xl shadow-lg bg-gold-400 cursor-pointer shadow-gold-550/15 duration-300 active:scale-95 flex items-center justify-center gap-2.5 hover:shadow-gold-550/25"
              >
                Bu Teklifi Randevuya Aktar
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
