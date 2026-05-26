import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Catalog } from './Catalog';

const localTranslations = {
  en: {
    brand: {
      tagline: "Swiss Horology",
      title: "Bespoke Chronographs",
      desc: "Experience the pinnacle of watchmaking. Exposing the tourbillon movement and hand-calibrated gears reveals the true depth of craftsmanship."
    },
    scrollDown: "Scroll to Explore",
    goShop: "Explore Boutique"
  },
  uk: {
    brand: {
      tagline: "Швейцарська Мануфактура",
      title: "Унікальні Годинники",
      desc: "Відчуйте досконалість високого годинникового мистецтва. Відкриті деталі турбійона та ручне калібрування занурюють у справжній вимір часу."
    },
    scrollDown: "Прокрутіть, щоб відкрити",
    goShop: "Перейти до магазину"
  }
};

export const Home: React.FC = () => {
  const { language } = useLanguage();
  const tLocal = language === 'uk' ? localTranslations.uk : localTranslations.en;
  const videoSrc = `${import.meta.env.BASE_URL}watch.mp4`;

  const catalogRef = useRef<HTMLDivElement>(null);

  const handleScrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-neutral-50 text-neutral-900 min-h-screen overflow-x-hidden font-sans select-none">
      {/* 1. HERO SECTION: Fullscreen Video Showcase */}
      <section className="relative h-screen w-full flex flex-col justify-between items-center overflow-hidden bg-black border-b border-neutral-800">
        
        {/* Full-viewport Background Video Loop */}
        <div className="absolute inset-0 w-full h-full z-10 flex items-center justify-center bg-black">
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-85"
          />
          {/* Subtle gradient overlay to enhance readability of typography and controls */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50 pointer-events-none z-15" />
        </div>

        {/* Giant Watermark Typography behind controls (but in front of video) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-full text-center pointer-events-none select-none z-15">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[12vw] font-light tracking-[0.35em] font-display text-white/5 uppercase leading-none select-none"
          >
            KRONOS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.6, duration: 1.2 }}
            className="text-[9px] sm:text-[11px] tracking-[0.45em] uppercase text-gold-400 font-bold mt-3 font-sans"
          >
            {language === 'uk' ? 'СТВОРЮЮЧИ ВІЧНІСТЬ' : 'CRAFTING ETERNITY'}
          </motion.p>
        </div>

        {/* Empty container just to push items with justify-between */}
        <div />

        {/* Floating Brand Welcome Card (Bottom-Left) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-24 left-6 right-6 md:left-12 md:right-auto md:w-[350px] z-20 p-6 rounded-xl bg-black/60 backdrop-blur-lg border border-white/10 shadow-2xl text-left"
        >
          <div className="space-y-2">
            <span className="text-[8px] sm:text-[9px] tracking-[0.25em] uppercase text-gold-400 font-bold block">
              {tLocal.brand.tagline}
            </span>
            <h2 className="text-lg sm:text-xl font-light font-display uppercase tracking-widest text-white leading-tight">
              {tLocal.brand.title}
            </h2>
            <p className="text-[10.5px] text-neutral-100 leading-relaxed font-sans tracking-wide">
              {tLocal.brand.desc}
            </p>
          </div>

          <button
            onClick={handleScrollToCatalog}
            className="group relative w-full mt-5 bg-gold-500 hover:bg-gold-400 text-neutral-950 font-bold py-3 px-5 rounded text-[9px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(212,175,55,0.25)] hover:shadow-[0_4px_20px_rgba(212,175,55,0.4)] cursor-pointer select-none"
          >
            <span>{tLocal.goShop}</span>
            <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* Pulsing Scroll Indicator */}
        <div 
          onClick={handleScrollToCatalog}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[8px] uppercase tracking-[0.25em] text-neutral-450 cursor-pointer z-25 group"
        >
          <span className="group-hover:text-gold-400 transition-colors">{tLocal.scrollDown}</span>
          <ChevronDown size={12} className="animate-bounce text-neutral-500 group-hover:text-gold-400 transition-colors" />
        </div>
      </section>

      {/* 2. CATALOG SECTION: Embedded Catalog Component */}
      <div id="catalog-section" ref={catalogRef} className="border-t border-neutral-200/80 bg-neutral-50 relative z-10 shadow-inner">
        <Catalog isEmbedded={true} />
      </div>
    </div>
  );
};
