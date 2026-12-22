import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Search,
  ShoppingCart,
  ChevronRight,
  Menu,
  X,
  Play,
  Monitor,
  Smartphone,
  Cpu,
  Settings,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  Star,
  Plus,
  Minus,
  MessageCircle,
  Calendar,
  Users,
  Wrench,
  Battery,
  Droplet,
  Plug,
  Volume2,
  Camera,
  MousePointerClick,
  Wifi,
  Headphones,
  Power
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { title: 'Tukar Skrin', icon: Smartphone, desc: 'Skrin retak, pecah, bergaris atau tidak berfungsi.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/Screenshot-2026-08-27-at-01.05.39.png' },
    { title: 'Tukar Bateri', icon: Battery, desc: 'Bateri cepat habis, kembung, panas atau telefon mudah mati.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/961658c5-d6fc-4c89-8f9c-27e1b79299ed.jpeg' },
    { title: 'Baiki Kerosakan Air', icon: Droplet, desc: 'Pemeriksaan dan pembaikan telefon yang terkena air.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/8f73614d-b343-467a-b419-54c62f342b6a.jpeg' },
    { title: 'Baiki Port Cas', icon: Plug, desc: 'Telefon susah dicas, charging perlahan atau port longgar.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/fbf545b7-d11a-4228-97a2-1e827c3296e1.jpeg' },
    { title: 'Baiki Speaker & Audio', icon: Volume2, desc: 'Masalah speaker, bunyi perlahan, pecah atau tiada bunyi.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/7e7fd82b-829f-4939-9312-35db85e1fd82.jpeg' },
    { title: 'Baiki Kamera', icon: Camera, desc: 'Kamera kabur, tidak fokus atau kamera depan/belakang tidak berfungsi.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ab5ed495-ceae-401a-a168-42a63fa6857a.jpeg' },
    { title: 'Baiki Butang', icon: MousePointerClick, desc: 'Masalah Power Button, Volume Button, Home Button dan butang lain.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/9be4884e-9e22-454e-80f3-1011fff74148.jpeg' },
    { title: 'Masalah Signal', icon: Wifi, desc: 'Signal lemah, tiada signal atau masalah sambungan rangkaian.' },
    { title: 'Baiki Headphone Jack', icon: Headphones, desc: 'Masalah audio melalui earphone atau headphone tidak dapat dikesan.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/images.jpeg' },
    { title: 'Telefon Tak Boleh Hidup', icon: Power, desc: 'Diagnosis masalah telefon yang mati atau gagal dihidupkan.', image: 'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/ee0f7e5c-7c3f-421f-b9df-e2c57f7568cb.jpeg' },
  ];

  const faqs = [
    { q: 'Apakah jenis gadget yang anda baiki?', a: 'Kami membaiki pelbagai jenis peranti seperti telefon pintar, tablet dan gadget terpilih. Hubungi kami untuk mengetahui sama ada peranti anda boleh dibaiki.' },
    { q: 'Jenama apa yang anda terima untuk dibaiki?', a: 'Kami menerima pelbagai jenama popular seperti Apple, Samsung, Huawei, Xiaomi, Oppo, Vivo, Realme dan banyak lagi.' },
    { q: 'Adakah anda menyediakan jaminan untuk servis pembaikan?', a: 'Ya, jaminan diberikan untuk servis dan alat ganti tertentu. Tempoh jaminan bergantung kepada jenis pembaikan dan komponen yang digunakan.' },
    { q: 'Bagaimana cara untuk mendapatkan servis pembaikan?', a: 'Anda boleh terus walk-in ke kedai kami atau hubungi kami melalui WhatsApp untuk membuat tempahan servis terlebih dahulu.' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#ff3b00] selection:text-white">
      {/* Top Bar */}
      <div className="hidden lg:block border-b border-white/10 bg-[#111111] text-sm">
        <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center py-3">
          <div className="flex items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#ff3b00]" />
              <span>+60 12-345 6789</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#ff3b00]" />
              <span>support@gadgetfix.com.my</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#ff3b00]" />
              <span>Kuala Lumpur, Malaysia</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <a href="#" className="hover:text-[#ff3b00] transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#ff3b00] transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#ff3b00] transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#ff3b00] transition-colors"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg py-4' : 'bg-[#0a0a0a] py-6'}`}>
        <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/logo.webp" 
              alt="Logo" 
              className="h-8 md:h-10 w-auto" 
              referrerPolicy="no-referrer" 
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-[#ff3b00] border-b-2 border-[#ff3b00] pb-1 font-bold text-sm uppercase tracking-wider">Home</a>
            <a href="#services" className="text-white hover:text-[#ff3b00] font-bold text-sm uppercase tracking-wider transition-colors pb-1">Servis</a>
            <a href="#about" className="text-white hover:text-[#ff3b00] font-bold text-sm uppercase tracking-wider transition-colors pb-1">Tentang Kami</a>
            <a href="#testimonials" className="text-white hover:text-[#ff3b00] font-bold text-sm uppercase tracking-wider transition-colors pb-1">Testimoni</a>
            <a href="#contact" className="text-white hover:text-[#ff3b00] font-bold text-sm uppercase tracking-wider transition-colors pb-1">Hubungi</a>
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center">
            <a href="#" className="border border-[#ff3b00] text-[#ff3b00] hover:bg-[#ff3b00] hover:text-white px-5 py-2.5 rounded-full font-bold uppercase tracking-wider text-sm transition-colors flex items-center gap-2">
              <MessageCircle className="w-4 h-4" /> Whatsapp Kami
            </a>
          </div>

          {/* Mobile Menu Btn */}
          <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={() => setMobileMenuOpen(false)}
        ></div>
        
        {/* Glass Menu Panel */}
        <div 
          className={`absolute top-0 right-0 w-[80%] max-w-sm h-full bg-white/5 backdrop-blur-2xl border-l border-white/10 p-6 flex flex-col transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl`}
        >
          <div className="flex justify-between items-center mb-10 mt-2">
            <img 
              src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/logo.webp" 
              alt="Logo" 
              className="h-8 w-auto" 
              referrerPolicy="no-referrer" 
            />
            <button className="text-white hover:text-[#ff3b00] transition-colors p-2" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="flex flex-col gap-8">
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-[#ff3b00] font-bold text-2xl uppercase tracking-wider">Home</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#ff3b00] font-bold text-2xl uppercase tracking-wider transition-colors">Servis</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#ff3b00] font-bold text-2xl uppercase tracking-wider transition-colors">Tentang Kami</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#ff3b00] font-bold text-2xl uppercase tracking-wider transition-colors">Testimoni</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-[#ff3b00] font-bold text-2xl uppercase tracking-wider transition-colors">Hubungi</a>
          </nav>

          <div className="mt-auto pb-8 flex flex-col gap-6">
            <img 
              src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/phones-half.webp" 
              alt="Gadget Repair" 
              className="w-full h-auto object-contain drop-shadow-2xl opacity-90" 
              referrerPolicy="no-referrer"
            />
            <a href="#" className="border border-[#ff3b00] bg-[#ff3b00]/10 text-[#ff3b00] hover:bg-[#ff3b00] hover:text-white px-5 py-5 rounded-xl font-bold uppercase tracking-wider text-lg transition-colors flex items-center justify-center gap-3 backdrop-blur-md w-full">
              <MessageCircle className="w-6 h-6" /> Whatsapp Kami
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-0 pb-[40px] md:pb-[56px] overflow-hidden">
        <div className="w-full relative z-10 flex flex-col items-center">
          <div className="w-full mb-8">
            <picture className="block w-full">
              <source
                media="(min-width: 768px)"
                srcSet="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/12/Gemini_Generated_Image_19ac1dfae8375287-scaled.jpeg"
              />
              <img 
                src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-18-2026-11_30_57-PM.png" 
                alt="GadgetFix Service" 
                className="w-full h-auto object-cover shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </picture>
          </div>

          <div className="container mx-auto px-[16px] max-w-[1280px] flex flex-col sm:flex-row gap-[16px] justify-center w-full">
            <a 
              href="https://wa.me/60172450285?text=Hai%20Gadgetfix" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-[#ff3b00] hover:bg-[#e63500] text-white px-[32px] py-[16px] font-bold uppercase tracking-wider text-[14px] rounded-xl transition-all shadow-lg hover:shadow-[#ff3b00]/25 hover:-translate-y-0.5 inline-flex items-center justify-center gap-[24px] min-w-[300px]"
            >
              <div className="flex items-center gap-[12px]">
                <Calendar className="w-[20px] h-[20px]" /> 
                <span>Tempah Servis Sekarang</span>
              </div>
              <ChevronRight className="w-[20px] h-[20px]" />
            </a>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="container mx-auto px-4 max-w-5xl relative z-20 mb-20 mt-4">
        <div className="bg-[#111111] rounded-[2rem] py-10 px-6 border border-white/5 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0 border-t-0">
              <Users className="w-8 h-8 text-[#ff3b00] mb-3" />
              <span className="text-lg font-bold mb-1 text-white">10,000+</span>
              <span className="text-sm text-gray-400">Pelanggan Berpuas Hati</span>
            </div>
            <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
              <Wrench className="w-8 h-8 text-[#ff3b00] mb-3" />
              <span className="text-lg font-bold mb-1 text-white">15,000+</span>
              <span className="text-sm text-gray-400">Peranti Telah Dibaiki</span>
            </div>
            <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
              <ShieldCheck className="w-8 h-8 text-[#ff3b00] mb-3" />
              <span className="text-lg font-bold mb-1 text-white">5+ TAHUN</span>
              <span className="text-sm text-gray-400">Pengalaman</span>
            </div>
            <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
              <Users className="w-8 h-8 text-[#ff3b00] mb-3" />
              <span className="text-lg font-bold mb-1 text-white uppercase">JURUTEKNIK PAKAR</span>
              <span className="text-sm text-gray-400">Berpengalaman & terlatih</span>
            </div>
          </div>
        </div>
      </div>

      {/* Promo Banner */}
      <div className="container mx-auto px-4 max-w-7xl mb-16 flex justify-center">
        <img 
          src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/593f30e0-4ac2-4e4f-a90f-720f28e84bf4.png" 
          alt="Promo Banner" 
          className="w-full max-w-5xl h-auto rounded-3xl shadow-2xl object-cover border border-white/10"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Services Section */}
      <section id="services" className="py-24 relative bg-[#0f0f0f]">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col items-center text-center mb-16 gap-6">
            <div className="max-w-3xl flex flex-col items-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-[2px] bg-[#ff3b00]"></div>
                <span className="text-[#ff3b00] font-bold uppercase tracking-widest text-sm">Servis Kami</span>
                <div className="w-12 h-[2px] bg-[#ff3b00]"></div>
              </div>
              <h2 className="text-5xl md:text-5xl font-black uppercase leading-tight mb-6">
                Penyelesaian Lengkap Untuk <span className="text-[#ff3b00]">Gadget Anda</span>
              </h2>
            </div>
            <a href="#" className="text-white hover:text-[#ff3b00] font-bold uppercase tracking-wider text-sm transition-colors flex items-center justify-center gap-2">
              Lihat Semua Servis <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-[#1a1a1a] border border-white/5 hover:border-[#ff3b00]/50 hover:-translate-y-2 transition-all duration-300 group rounded flex flex-col items-center text-center overflow-hidden">
                {service.image ? (
                  <div className="w-full h-48 overflow-hidden relative">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent"></div>
                  </div>
                ) : (
                  <div className="w-full h-48 bg-[#222] group-hover:bg-[#ff3b00] flex items-center justify-center transition-colors duration-300">
                    <service.icon className="w-16 h-16 text-white" />
                  </div>
                )}
                
                <div className="p-8 flex flex-col items-center flex-grow w-full">
                  <h3 className="text-lg font-bold mb-4 uppercase">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 border-y border-white/5 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 max-w-4xl flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-[#ff3b00]"></div>
            <span className="text-[#ff3b00] font-bold uppercase tracking-widest text-sm">Kenapa Pilih Kami</span>
            <div className="w-12 h-[2px] bg-[#ff3b00]"></div>
          </div>
          <h2 className="text-5xl md:text-5xl font-black uppercase leading-tight mb-6">
            Pakar Pembaikan Gadget <span className="text-[#ff3b00]">Terbaik Anda</span>
          </h2>
          <p className="text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto">
            Dengan kepakaran teknikal profesional, kami menjanjikan servis yang pantas, tepat dan selamat untuk semua peranti anda.
          </p>
          
          <div className="flex flex-col md:flex-row flex-wrap justify-center gap-6 mb-10">
            {[
              'Juruteknik Berpengalaman & Bertauliah',
              'Alat Ganti Berkualiti Tinggi & Tulen',
              'Servis Pantas (Boleh Siap Dalam 30 Minit)',
              'Jaminan Pembaikan Untuk Ketenangan Minda'
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-3 bg-[#1a1a1a] p-6 rounded border border-white/5 w-full md:w-[calc(50%-12px)]">
                <div className="w-12 h-12 rounded-full bg-[#ff3b00]/20 flex items-center justify-center flex-shrink-0 mb-2">
                  <CheckCircle className="w-6 h-6 text-[#ff3b00]" />
                </div>
                <span className="font-bold">{item}</span>
              </div>
            ))}
          </div>
          
          <a href="https://wa.me/60172450285?text=Hai%20Gadgetfix" target="_blank" rel="noopener noreferrer" className="bg-[#ff3b00] hover:bg-[#e63500] text-white px-10 py-5 font-bold uppercase tracking-wider text-base rounded-xl transition-colors inline-block shadow-lg hover:shadow-xl hover:-translate-y-1 transform duration-200">
            Hubungi Pakar Kami
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-[#0f0f0f]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-[#ff3b00]"></div>
              <span className="text-[#ff3b00] font-bold uppercase tracking-widest text-sm">Soalan Lazim</span>
              <div className="w-12 h-[2px] bg-[#ff3b00]"></div>
            </div>
            <h2 className="text-5xl md:text-5xl font-black uppercase">Ada Pertanyaan?</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-[#1a1a1a] border border-white/5 rounded overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className={`font-bold text-lg ${activeFaq === index ? 'text-[#ff3b00]' : 'text-white'}`}>
                    {faq.q}
                  </span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded flex items-center justify-center transition-colors ${activeFaq === index ? 'bg-[#ff3b00] text-white' : 'bg-[#222] text-white'}`}>
                    {activeFaq === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${activeFaq === index ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111111] pt-20 pb-10 border-t border-white/10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12 mb-16 text-center md:text-left">
            
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center justify-center md:justify-start mb-6">
                <img 
                  src="https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/08/logo.webp" 
                  alt="Logo" 
                  className="h-8 md:h-10 w-auto" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
                Pusat baik pulih gadget & telefon pintar terkemuka dengan perkhidmatan pakar, jujur, dan harga berpatutan.
              </p>
              <div className="flex gap-3 justify-center md:justify-start">
                <a href="#" className="w-10 h-10 bg-[#222] hover:bg-[#ff3b00] text-white flex items-center justify-center rounded transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-[#222] hover:bg-[#ff3b00] text-white flex items-center justify-center rounded transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 bg-[#222] hover:bg-[#ff3b00] text-white flex items-center justify-center rounded transition-colors"><Instagram className="w-5 h-5" /></a>
              </div>
            </div>

            <div className="flex flex-col items-center md:items-end">
              <h4 className="text-lg font-bold uppercase tracking-wider mb-6">Contact Info</h4>
              <ul className="space-y-4 flex flex-col items-center md:items-end">
                <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 text-gray-400 text-center md:text-right">
                  <span className="md:order-1 flex-1">GadgetFix<br/>No. 17A, Jalan Kristal K7/K,<br/>Seksyen 7, 40000 Shah Alam,<br/>Selangor Darul Ehsan.</span>
                  <MapPin className="w-5 h-5 text-[#ff3b00] flex-shrink-0 md:order-2 md:mt-1" />
                </li>
                <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 text-gray-400 text-center md:text-right">
                  <span className="md:order-1 flex-1">(60) 13 866 0098</span>
                  <Phone className="w-5 h-5 text-[#ff3b00] flex-shrink-0 md:order-2" />
                </li>
                <li className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 text-gray-400 text-center md:text-right">
                  <span className="md:order-1 flex-1">support@gadgetfix.com.my</span>
                  <Mail className="w-5 h-5 text-[#ff3b00] flex-shrink-0 md:order-2" />
                </li>
              </ul>
            </div>
            
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col items-center gap-4 text-gray-500 text-sm text-center">
            <p>&copy; {new Date().getFullYear()} GadgetFix. All rights reserved.</p>
            <div className="flex gap-4 justify-center">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
