import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Heart, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { cartCount, setIsOpen: setCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track page scroll to add background blur/shadow
  useEffect(() => {
    const handleScroll = () => {
      const threshold = location.pathname === '/' ? window.innerHeight - 80 : 20;
      setScrolled(window.scrollY > threshold);
    };
    
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  // Close mobile menu on path changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.catalog, path: '/catalog' },
  ];

  const isDarkBackground = location.pathname === '/' && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 border-b border-neutral-205 backdrop-blur-xl py-4 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden transition-colors cursor-pointer ${
            isDarkBackground ? 'text-white hover:text-white/80' : 'text-neutral-600 hover:text-neutral-900'
          }`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Branding Logo */}
        <Link
          to="/"
          className={`text-2xl font-semibold tracking-[0.25em] font-display transition-all duration-300 hover:opacity-80 absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 ${
            isDarkBackground ? 'text-white' : 'text-neutral-900'
          }`}
        >
          KRONOS
        </Link>

        {/* Desktop Navigation Link Array */}
        <nav className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                  isDarkBackground
                    ? `hover:text-white ${isActive ? 'text-white font-semibold' : 'text-white/70'}`
                    : `hover:text-neutral-900 ${isActive ? 'text-neutral-900 font-semibold' : 'text-neutral-550'}`
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-gold-500 shadow-[0_0_6px_rgba(212,175,55,0.5)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Interactive Action Badges */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Language Toggle Dropdown */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'uk' : 'en')}
            className={`flex items-center gap-1.5 text-xs transition-colors tracking-widest uppercase font-medium cursor-pointer ${
              isDarkBackground ? 'text-white/70 hover:text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
            title="Switch Language"
          >
            <Globe size={13} className={isDarkBackground ? 'text-white/60' : 'text-neutral-400'} />
            <span>{language === 'en' ? 'UK' : 'EN'}</span>
          </button>

          {/* Wishlist Link */}
          <Link
            to="/wishlist"
            className={`relative transition-colors ${
              isDarkBackground ? 'text-white/70 hover:text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
            title={t.nav.wishlist}
          >
            <Heart size={19} className={wishlist.length > 0 ? 'fill-red-500 text-red-500' : ''} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center scale-90 border border-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart vault trigger */}
          <button
            onClick={() => setCartOpen(true)}
            className={`relative transition-colors cursor-pointer ${
              isDarkBackground ? 'text-white/70 hover:text-white' : 'text-neutral-500 hover:text-neutral-900'
            }`}
            title={t.nav.cart}
          >
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gold-500 text-neutral-950 text-[8px] font-bold rounded-full w-4 h-4 flex items-center justify-center scale-90 border border-white shadow-[0_0_6px_rgba(212,175,55,0.2)]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Framer-motion replacement logic or standard transition) */}
      <div
        className={`fixed top-[73px] left-0 w-full h-[calc(100vh-73px)] bg-white/98 backdrop-blur-2xl border-t border-neutral-100 transition-all duration-300 md:hidden z-30 flex flex-col justify-between py-12 px-8 ${
          mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-full pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-lg tracking-[0.2em] uppercase font-display font-medium ${
                  isActive ? 'text-gold-600' : 'text-neutral-600'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            to="/wishlist"
            onClick={() => setMobileMenuOpen(false)}
            className={`text-lg tracking-[0.2em] uppercase font-display font-medium ${
              location.pathname === '/wishlist' ? 'text-gold-600' : 'text-neutral-600'
            }`}
          >
            {t.nav.wishlist} ({wishlist.length})
          </Link>
        </nav>

        <div className="border-t border-neutral-200 pt-8 text-neutral-400 text-xs tracking-widest uppercase">
          KRONOS BOUTIQUE
        </div>
      </div>
    </header>
  );
};
