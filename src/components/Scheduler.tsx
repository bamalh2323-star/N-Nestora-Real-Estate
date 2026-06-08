import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Check, Sparkles, User, Mail, FileText, ChevronRight, Briefcase, BookmarkCheck, Trash2, Phone } from 'lucide-react';
import { Booking } from '../types';

interface SchedulerProps {
  initialData?: {
    spaceType: string;
    budget: string;
    notes: string;
  } | null;
  onClearInitialData?: () => void;
}

export default function Scheduler({ initialData, onClearInitialData }: SchedulerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [serviceType, setServiceType] = useState('Arch Design');
  const [spaceType, setSpaceType] = useState('Villa / Müstakil Ev');
  const [estimatedBudget, setEstimatedBudget] = useState('500.000 € under');
  const [notes, setNotes] = useState('');
  
  // Bookings list synced with localStorage
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<'book' | 'my-bookings'>('book');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Time slots config
  const timeSlots = ['10:00', '11:30', '14:00', '15:30', '17:00'];

  const budgetOptions = [
    '250.000 € altı',
    '250.000 - 500.000 €',
    '500.000 - 1.500.000 €',
    '1.500.000 € ve üzeri'
  ];

  // Map estimate data if transferred
  useEffect(() => {
    if (initialData) {
      setSpaceType(initialData.spaceType);
      setEstimatedBudget(initialData.budget);
      setNotes(initialData.notes);
      setActiveTab('book'); // focus state
    }
  }, [initialData]);

  // Sync state on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('nestora_real_estate_bookings');
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Localstorage recovery failed", e);
    }
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !date || !timeSlot) return;

    // Generative architectural design styler matching based on inputs
    let concept = 'Doğal & Minimalist İskandinav';
    let colors = ['Mat Siyah', 'Kül Beji', 'Meşe Ahşabı'];
    let materials = ['Doğal Meşe Keresteleri', 'Pirinç Profil Detaylar', 'Kuvars Tezgah Taşı'];
    let estimateTimeline = 'Tasarım: 3 Ay, İnşaat: 10 Ay';

    if (spaceType.includes('Ofis') || spaceType.includes('Workspace')) {
      concept = 'Brütal Endüstriyel Modernizm';
      colors = ['Paslanmaz Çelik', 'Ham Beton Gri', 'Antrasit Siyah'];
      materials = ['Brüt Beton Levhalar', 'Akustik Metal Paneller', 'Low-E Akıllı Cephe Camı'];
      estimateTimeline = 'Tasarım: 4 Ay, İnşaat: 12 Ay';
    } else if (spaceType.includes('Resort') || spaceType.includes('Otel') || spaceType.includes('Wellness')) {
      concept = 'Premium Japandi ve Zen Konsepti';
      colors = ['Kömür Siyahı', 'Bal Sarısı', 'Yumuşak Krem'];
      materials = ['Hinoki Çam Keresteleri', 'Doğal Kayrak Blok Taşlar', 'Saten Lake Ahşaplar'];
      estimateTimeline = 'Tasarım: 6 Ay, İnşaat: 16 Ay';
    } else if (estimatedBudget.includes('1.500.000') || estimatedBudget.includes('Legacy')) {
      concept = 'Elite Klasik Ultra-Premium Görsel Estetik';
      colors = ['Mat Altın Vurgular', 'Pietra Siyah Mermer', 'Yumuşak Fildişi'];
      materials = ['İtalyan Carrara Mermer Blokları', 'Geniş Temperli Boy Camlar', 'Western Kırmızı Sedir'];
      estimateTimeline = 'Tasarım: 5 Ay, İnşaat: 14 Ay';
    }

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      clientName: name,
      clientEmail: email,
      date,
      time: timeSlot,
      serviceType,
      spaceType,
      estimatedBudget,
      notes: notes || 'Metrik açıklama eklenmedi.',
      timestamp: new Date().toLocaleDateString('tr-TR'),
      styleRecommendation: {
        concept,
        colors,
        materials,
        estimateTimeline
      }
    };

    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('nestora_real_estate_bookings', JSON.stringify(updated));

    // Reset fields
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setTimeSlot('');
    setNotes('');
    
    if (onClearInitialData) onClearInitialData();

    setSuccessMessage('Tebrikler! Görüşme randevunuz başarıyla oluşturuldu. Stil analiz kaydınız raporlandı.');
    setActiveTab('my-bookings');

    setTimeout(() => {
      setSuccessMessage(null);
    }, 6000);
  };

  const handleCancelBooking = (id: string) => {
    const filtered = bookings.filter(b => b.id !== id);
    setBookings(filtered);
    localStorage.setItem('nestora_real_estate_bookings', JSON.stringify(filtered));
  };

  return (
    <section id="scheduler" className="py-24 sm:py-32 bg-dark-bg text-white relative overflow-hidden">
      {/* Dynamic ambient orb overlay */}
      <div className="absolute right-1/4 top-1/3 w-[380px] h-[380px] bg-gold-400/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[1px] w-8 bg-gold-400"></div>
              <span className="text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-gold-400">
                Görüşme ve Sinerji
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none">
              Mimarlık Atölyesi Randevusu
            </h2>
          </div>

          {/* Quick Sub-tab selector */}
          <div className="lg:col-span-4 flex items-center justify-start lg:justify-end">
            <div className="flex bg-dark-surface border border-dark-border p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('book')}
                className={`px-4 py-2 rounded-lg text-xs s:text-sm font-sans font-bold transition-all cursor-pointer ${
                  activeTab === 'book'
                    ? 'bg-gold-400 text-dark-bg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Görüşme Planla
              </button>
              <button
                onClick={() => setActiveTab('my-bookings')}
                className={`px-4 py-2 rounded-lg text-xs s:text-sm font-sans font-bold transition-all relative flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'my-bookings'
                    ? 'bg-gold-400 text-dark-bg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Görüşmelerim
                {bookings.length > 0 && (
                  <span className="w-5 h-5 rounded-full bg-gold-620 bg-gold-600 flex items-center justify-center text-[10px] text-white font-bold">
                    {bookings.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Panel Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'book' ? (
            <motion.div
              key="book-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              
              {/* Form Input Container Left Column (7/12) */}
              <form onSubmit={handleBookingSubmit} className="lg:col-span-8 bg-dark-surface border border-dark-border p-6 sm:p-10 rounded-3xl space-y-6 shadow-xl">
                <div>
                  <h3 className="font-heading font-bold text-lg text-white mb-1.5">Kişisel ve İletişim Bilgileri</h3>
                  <p className="text-xs font-sans text-gray-400 leading-relaxed">Toplantı koordinasyonunun sağlıklı yürütülebilmesi için bilgilerinizi doğrulayın.</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="relative">
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      Adınız Soyadınız / Yatırımcı Grup
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 focus:ring-1 focus:ring-gold-400 rounded-xl px-4 py-3 pl-11 text-sm font-medium text-white transition-all outline-none"
                      />
                      <User className="absolute left-4 top-3.5 w-4 h-4 text-gray-500" />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      E-Posta Adresiniz
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 focus:ring-1 focus:ring-gold-400 rounded-xl px-4 py-3 pl-11 text-sm font-medium text-white transition-all outline-none"
                      />
                      <Mail className="absolute left-4 top-3.5 w-4 h-4 text-gray-500" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone number field */}
                  <div className="relative">
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      Telefon Numaranız
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="+90 532 000 0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 focus:ring-1 focus:ring-gold-400 rounded-xl px-4 py-3 pl-11 text-sm font-medium text-white transition-all outline-none"
                      />
                      <Phone className="absolute left-4 top-3.5 w-4 h-4 text-gray-500" />
                    </div>
                  </div>

                  {/* Space Type select option */}
                  <div className="relative">
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      Hedeflenen Alan Kategorisi
                    </label>
                    <select
                      value={spaceType}
                      onChange={(e) => setSpaceType(e.target.value)}
                      className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 rounded-xl p-3.5 text-sm font-medium text-white outline-none cursor-pointer"
                    >
                      <option value="Villa / Müstakil Ev">Villa / Müstakil Ev</option>
                      <option value="Şirket Ofisi / Genel Merkez">Şirket Ofisi / Genel Merkez</option>
                      <option value="Ekolojik Otel / Resort">Ekolojik Otel / Resort</option>
                      <option value="Lüks Daire / Rezidans">Lüks Daire / Rezidans</option>
                      <option value="Restoran & Gastronomi Salonu">Restoran & Gastronomi Salonu</option>
                    </select>
                  </div>
                </div>

                {/* Service type & Budget select box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      Ana Hizmet Alımı
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 rounded-xl p-3.5 text-sm font-medium text-white outline-none cursor-pointer"
                    >
                      <option value="Arch Design">Mimarlık & Planlama (Arch Design)</option>
                      <option value="Interior Design">İç Mimari & Dekor Curation (Interior Design)</option>
                      <option value="Urban Planning">Kentsel Tasarım & Çevre Düzenleme</option>
                      <option value="Project Manage">Baştan uca Proje Süreç Yönetimi</option>
                    </select>
                  </div>

                  <div className="relative">
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      Öngörülen Yatırım Bütçesi
                    </label>
                    <select
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(e.target.value)}
                      className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 rounded-xl p-3.5 text-sm font-medium text-white outline-none cursor-pointer"
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Calendar Date & Hours slots selector */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      4. GÖRÜŞME TARİHİ
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 rounded-xl p-3.5 text-sm font-medium text-white outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                      5. UYGUN SAAT DİLİMİ
                    </label>
                    <div className="flex flex-wrap gap-2 text-center">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`flex-1 border text-sm font-semibold p-3.5 rounded-xl transition-all duration-200 cursor-pointer ${
                            timeSlot === slot
                              ? 'bg-gold-400/10 border-gold-400 text-gold-400'
                              : 'bg-dark-bg border-dark-border text-gray-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Notes/Text-area details */}
                <div>
                  <label className="text-[10px] font-sans font-bold uppercase tracking-wider text-gray-500 mb-2 block">
                    PROJELENDİRME VE HAYAL EDİLEN ALAN DETAYLARI
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      placeholder="Malzeme tercihleri, hedef kitle, arazinin coğrafi konumu ve genel hayalleriniz..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-dark-bg border border-dark-border focus:border-gold-400 focus:ring-1 focus:ring-gold-400 rounded-xl p-4 pl-11 text-sm font-medium text-white transition-all outline-none resize-none"
                    />
                    <FileText className="absolute left-4 top-4.5 w-4 h-4 text-gray-500" />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-gold-400 hover:bg-gold-300 text-dark-bg font-sans font-bold text-sm sm:text-base p-4 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-gold-550/10 hover:shadow-gold-550/25"
                  >
                    Tasarım Görüşmesini Rezerv Et <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </form>

              {/* Informational Guidelines card right column (4/12) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Visual guideline cards */}
                <div className="bg-dark-surface border border-dark-border p-6 rounded-3xl shadow-lg">
                  <div className="flex gap-3 items-center mb-4">
                    <div className="p-2.5 rounded-lg bg-gold-400/10 text-gold-400">
                      <Sparkles className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-white text-base">Ücretsiz Yapay Analiz</h4>
                      <p className="text-[10px] font-sans tracking-wide text-gray-500">NESTORA ENGINE RECOMMENDATION</p>
                    </div>
                  </div>
                  <p className="font-sans font-medium text-gray-300 text-xs sm:text-sm leading-relaxed">
                    Hayalinizdeki alanı üst sütunda kurgulayarak randevu aldığınızda, Nestora akıllı algoritması seçtiğiniz segment ve bütçeye özel İtalyan mermerleri, Japon fındığı ahşapları ve sürdürülebilir mimari iskelet modellerini barındıran tam teşekküllü bir **Stil Kartı Raporu** oluşturur.
                  </p>
                </div>

                <div className="bg-dark-surface border border-dark-border p-6 rounded-3xl shadow-lg">
                  <div className="flex gap-3 items-center mb-4">
                    <div className="p-2.5 rounded-lg bg-gold-400/10 text-gold-400">
                      <Briefcase className="w-5 h-5 text-gold-400" />
                    </div>
                    <div>
                      <h4 className="font-heading font-extrabold text-white text-base">Görüşme Detayları</h4>
                      <p className="text-[10px] font-sans tracking-wide text-gray-500">MÜŞTERİ HİZMETLERİ SÖZÜ</p>
                    </div>
                  </div>
                  <ul className="space-y-3 font-sans font-medium text-xs sm:text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <Check className="w-4.5 h-4.5 text-gold-400 mt-0.5 shrink-0" />
                      <span>Tamamen ücretsiz 45 dakikalık konsept brifingi.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4.5 h-4.5 text-gold-400 mt-0.5 shrink-0" />
                      <span>BIM/CAD modelleri ve bütçe çizelgesinin tartışılması.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4.5 h-4.5 text-gold-400 mt-0.5 shrink-0" />
                      <span>Toplantı esnasında Zoom, Teams veya ofis davet bağlantısı sağlanır.</span>
                    </li>
                  </ul>
                </div>
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="list-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {successMessage && (
                <div className="bg-gold-500/10 border border-gold-400/40 p-4 sm:p-5 rounded-2xl text-gold-400 flex items-center gap-3 shadow-lg max-w-4xl">
                  <BookmarkCheck className="w-6 h-6 text-gold-400 shrink-0" />
                  <p className="font-sans font-bold text-xs sm:text-sm">{successMessage}</p>
                </div>
              )}

              {bookings.length === 0 ? (
                <div className="bg-dark-surface border border-dark-border py-16 text-center rounded-3xl max-w-4xl mx-auto">
                  <p className="font-sans font-semibold text-gray-400 text-sm sm:text-base">Mevcut planlanmış bir mimari görüşmeniz bulunmamaktadır.</p>
                  <p className="text-xs font-sans text-gray-600 mt-1 max-w-xs mx-auto leading-relaxed">Projelerinize start vermek ve ücretsiz bütçe-konsept analizinden yararlanmak için Görüşme Planla sekmesini ziyaret edin.</p>
                  <button
                    onClick={() => setActiveTab('book')}
                    className="mt-6 bg-gold-400 hover:bg-gold-300 text-dark-bg font-sans font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg active:scale-95 transition-all cursor-pointer"
                  >
                    Hemen Görüşme Ayarla
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Bookings cards stack left (8/12) */}
                  <div className="lg:col-span-8 space-y-6">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="bg-dark-surface border border-dark-border p-6 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between gap-6 hover:border-gold-805/30 transition-all shadow-md"
                      >
                        {/* Core Details */}
                        <div className="space-y-3.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-gold-405 bg-gold-400/10 text-gold-400 border border-gold-400/20 px-2.5 py-1 rounded-lg">
                              {booking.serviceType}
                            </span>
                            <span className="text-xs text-gray-500 font-sans font-medium">Booked on {booking.timestamp}</span>
                          </div>

                          <div>
                            <h4 className="font-heading font-extrabold text-xl text-white tracking-tight">{booking.clientName}</h4>
                            <p className="text-xs font-sans text-gray-400 mt-0.5 select-all">{booking.clientEmail}</p>
                          </div>

                          <div className="grid grid-cols-2 gap-4 pt-2">
                            <div>
                              <p className="text-[9px] uppercase font-sans tracking-wider text-gray-500">Toplantı Günü & Saati</p>
                              <p className="text-sm text-white font-bold flex items-center gap-1 mt-0.5">
                                <Calendar className="w-4 h-4 text-gold-400" /> {booking.date} @ {booking.time}
                              </p>
                            </div>
                            <div>
                              <p className="text-[9px] uppercase font-sans tracking-wider text-gray-500">Planlanan Alan & Bütçe</p>
                              <p className="text-xs sm:text-sm text-white font-bold truncate mt-0.5">
                                {booking.spaceType} / {booking.estimatedBudget}
                              </p>
                            </div>
                          </div>

                          <div>
                            <p className="text-[9px] uppercase font-sans tracking-wider text-gray-500 mb-1">Müşteri Açıklamaları</p>
                            <p className="text-xs font-sans font-medium text-gray-300 leading-relaxed bg-dark-bg/60 p-3 rounded-lg border border-dark-border/40">
                              {booking.notes}
                            </p>
                          </div>
                        </div>

                        {/* Styler Recommendation Right Part */}
                        {booking.styleRecommendation && (
                          <div className="md:w-64 bg-dark-bg p-5 border border-dark-border/80 rounded-2xl flex flex-col justify-between shrink-0">
                            <div>
                              <div className="flex items-center gap-1.5 mb-3.5">
                                <Sparkles className="w-4 h-4 text-gold-450 text-gold-400 animate-pulse" />
                                <span className="text-[10px] font-sans font-[800] uppercase tracking-wider text-gold-400">ÖNERİLEN STİL KARTI</span>
                              </div>
                              
                              <p className="text-xs font-bold text-white mb-2 leading-tight">{booking.styleRecommendation.concept}</p>
                              
                              <div className="mb-3.5">
                                <span className="text-[8px] font-sans font-bold text-gray-505 uppercase tracking-wider text-gray-500 block mb-1">RENK DOSYASI</span>
                                <div className="flex flex-wrap gap-1.5">
                                  {booking.styleRecommendation.colors.map((col, cId) => (
                                    <span key={cId} className="text-[10px] font-sans font-medium bg-dark-surface border border-dark-border text-gray-300 px-2 py-0.5 rounded">
                                      {col}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <span className="text-[8px] font-sans font-bold text-gray-505 uppercase tracking-wider text-gray-500 block mb-1">ANA YAPISAL MATERYALLER</span>
                                <p className="text-[11px] font-sans text-gray-400 leading-snug">
                                  {booking.styleRecommendation.materials.join(', ')}
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={() => handleCancelBooking(booking.id)}
                              className="mt-6 flex items-center justify-center gap-2 text-xs font-sans font-bold text-red-400 border border-red-500/10 hover:bg-red-500/10 p-2.5 rounded-xl transition-all cursor-pointer w-full text-center"
                            >
                              <Trash2 className="w-4 h-4" /> Rezervasyonu İptal Et
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Summary Right stat bar (4/12) */}
                  <div className="lg:col-span-4 bg-dark-surface border border-dark-border p-6 rounded-3xl space-y-6">
                    <h3 className="font-heading font-extrabold text-white text-base">Görüşme İletişim Brifingi</h3>
                    <p className="font-sans font-medium text-xs sm:text-sm text-gray-400 leading-relaxed">
                      Sistemimiz yerel tarayıcı verilerinizi kullanarak randevu kayıtlarınızı korur. Atölye ekibimiz planlanan günün sabahında, buraya kaydetmiş olduğunuz e-posta adresi üzerinden sizinle doğrudan Zoom veya fiziki ofis adresi koordinatlarını paylaşacaktır.
                    </p>
                    
                    <div className="pt-4 border-t border-dark-border">
                      <p className="text-[10px] uppercase font-sans tracking-wide text-gray-500 mb-1">NESTORA DESTEK HATTI</p>
                      <p className="text-sm font-bold text-white leading-none">+90 (212) 888 44 22</p>
                      <p className="text-xs font-sans text-gray-600 mt-0.5">Hafta içi 09:00 - 18:00 saatleri</p>
                    </div>
                  </div>

                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
