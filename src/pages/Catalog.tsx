import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Heart, X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { WatchViewer } from '../components/watch-3d/WatchViewer';
import { mockWatches } from '../data/watches';
import type { Watch, CaseMaterial, DialColor, StrapMaterial } from '../types/watch';

export const Catalog: React.FC<{ isEmbedded?: boolean }> = ({ isEmbedded = false }) => {
  const { t, formatPrice, language } = useLanguage();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart, setIsOpen: setCartOpen } = useCart();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState(() => {
      const params = new URLSearchParams(window.location.search);
      const initialCollection = params.get('collection');
      return initialCollection === 'exposed' ? 'Exposed' : initialCollection === 'imperial' ? 'Imperial' : initialCollection === 'carbon' ? 'Carbon' : '';
  });
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [selectedStrap, setSelectedStrap] = useState('All');
  const [maxPrice, setMaxPrice] = useState(300000);
  const [sortBy, setSortBy] = useState('price-asc');
  
  // Quick Preview modal target watch
  const [previewWatch, setPreviewWatch] = useState<Watch | null>(null);

  // Toggle visual filters drawer on mobile
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Dynamic filter arrays from watch data
  const brands = useMemo(() => ['All', ...new Set(mockWatches.map((w) => w.brand))], []);
  const materials: ('All' | CaseMaterial)[] = ['All', 'steel', 'rose_gold', 'black_carbon'];
  const colors: ('All' | DialColor)[] = ['All', 'emerald', 'blue', 'black', 'skeleton'];
  const straps: ('All' | StrapMaterial)[] = ['All', 'steel', 'leather', 'rubber'];

  // Apply filters & search queries
  const filteredWatches = useMemo(() => {
    return mockWatches
      .filter((watch) => {
        const matchesSearch =
          watch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          watch.collection.toLowerCase().includes(searchQuery.toLowerCase()) ||
          watch.brand.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesBrand = selectedBrand === 'All' || watch.brand === selectedBrand;
        
        const matchesMaterial =
          selectedMaterial === 'All' || watch.defaultCase === selectedMaterial;

        const matchesColor = selectedColor === 'All' || watch.defaultDial === selectedColor;

        const matchesStrap = selectedStrap === 'All' || watch.defaultStrap === selectedStrap;

        const matchesPrice = watch.price <= maxPrice;

        return (
          matchesSearch &&
          matchesBrand &&
          matchesMaterial &&
          matchesColor &&
          matchesStrap &&
          matchesPrice
        );
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [searchQuery, selectedBrand, selectedMaterial, selectedColor, selectedStrap, maxPrice, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('All');
    setSelectedMaterial('All');
    setSelectedColor('All');
    setSelectedStrap('All');
    setMaxPrice(300000);
    setSortBy('price-asc');
  };

  const handleQuickAdd = (watch: Watch) => {
    addToCart(watch, 1, watch.defaultDial, watch.defaultCase, watch.defaultStrap);
    setCartOpen(true);
  };

  return (
    <div className={`w-full bg-neutral-50 text-neutral-900 ${isEmbedded ? 'py-16' : 'pt-24 pb-16 min-h-screen'} px-6 md:px-12 font-sans relative`}>
      {!isEmbedded && (
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.03)_0%,transparent_60%)] pointer-events-none" />
      )}

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Title page */}
        <div className="text-left space-y-2">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-semibold">{t.catalog.title}</span>
          <h1 className="text-3xl sm:text-4xl font-light font-display uppercase tracking-widest">{t.catalog.title}</h1>
        </div>

        {/* Filter bar, search and sort header */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between border-b border-neutral-900 pb-6">
          {/* Search container */}
          <div className="relative max-w-md w-full">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder={t.catalog.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-neutral-250 rounded-full pl-11 pr-6 py-2.5 text-xs text-neutral-850 placeholder-neutral-400 focus:outline-none focus:border-gold-500 focus:bg-white transition-all tracking-wider font-sans"
            />
          </div>

          <div className="flex items-center gap-3 justify-between sm:justify-end">
            {/* Mobile Filter toggle button */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 border border-neutral-200 hover:border-neutral-300 bg-white/70 px-4 py-2.5 rounded-full text-xs uppercase tracking-wider text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              <Filter size={14} />
              <span>{t.catalog.filters}</span>
            </button>

            {/* Sorting select container */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest hidden sm:inline">
                {t.catalog.sortBy}:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-neutral-200 hover:border-neutral-300 rounded px-3 py-2 text-xs text-neutral-600 hover:text-neutral-900 focus:outline-none focus:border-gold-500 transition-colors uppercase tracking-wider font-medium cursor-pointer"
              >
                <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                <option value="rating">{t.catalog.sortRating}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main layout split (Filters / Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filters Side Panel */}
          <div className="hidden lg:block space-y-6 text-left">
            <div className="flex justify-between items-center border-b border-neutral-200 pb-3">
              <span className="text-xs uppercase tracking-widest font-semibold text-neutral-800 flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-gold-500" />
                {t.catalog.filters}
              </span>
              {(selectedBrand !== 'All' || selectedMaterial !== 'All' || selectedColor !== 'All' || selectedStrap !== 'All' || maxPrice !== 300000 || searchQuery !== '') && (
                <button
                  onClick={handleResetFilters}
                  className="text-[9px] uppercase tracking-widest text-gold-600 hover:underline cursor-pointer"
                >
                  {t.catalog.resetFilters}
                </button>
              )}
            </div>

            {/* Brand Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                {t.catalog.brand}
              </label>
              <div className="flex flex-col gap-1.5">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`text-left text-xs uppercase tracking-wider py-1 px-2 rounded transition-colors cursor-pointer ${
                      selectedBrand === brand
                        ? 'bg-gold-500/10 text-gold-600 border-l border-gold-500'
                        : 'text-neutral-550 hover:text-neutral-950'
                    }`}
                  >
                    {brand === 'All' ? t.catalog.allBrands : brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Material Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                {t.catalog.material}
              </label>
              <div className="flex flex-col gap-1.5">
                {materials.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(mat)}
                    className={`text-left text-xs uppercase tracking-wider py-1 px-2 rounded transition-colors cursor-pointer ${
                      selectedMaterial === mat
                        ? 'bg-gold-500/10 text-gold-600 border-l border-gold-500'
                        : 'text-neutral-550 hover:text-neutral-950'
                    }`}
                  >
                    {mat === 'All' ? t.catalog.allMaterials : t.product.materials[mat]}
                  </button>
                ))}
              </div>
            </div>

            {/* Dial Color Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                {t.catalog.dialColor}
              </label>
              <div className="flex flex-col gap-1.5">
                {colors.map((col) => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    className={`text-left text-xs uppercase tracking-wider py-1 px-2 rounded transition-colors cursor-pointer ${
                      selectedColor === col
                        ? 'bg-gold-500/10 text-gold-600 border-l border-gold-500'
                        : 'text-neutral-550 hover:text-neutral-950'
                    }`}
                  >
                    {col === 'All' ? t.catalog.allColors : t.product.dials[col]}
                  </button>
                ))}
              </div>
            </div>

            {/* Strap Type Filter */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                {t.catalog.strapType}
              </label>
              <div className="flex flex-col gap-1.5">
                {straps.map((str) => (
                  <button
                    key={str}
                    onClick={() => setSelectedStrap(str)}
                    className={`text-left text-xs uppercase tracking-wider py-1 px-2 rounded transition-colors cursor-pointer ${
                      selectedStrap === str
                        ? 'bg-gold-500/10 text-gold-600 border-l border-gold-500'
                        : 'text-neutral-550 hover:text-neutral-950'
                    }`}
                  >
                    {str === 'All' ? t.catalog.allStraps : t.product.straps[str]}
                  </button>
                ))}
              </div>
            </div>

            {/* Price range filter */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
                <span>{t.catalog.priceRange}</span>
                <span className="text-neutral-800 font-sans font-medium">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min="100000"
                max="300000"
                step="10000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
              />
              <div className="flex justify-between text-[8px] text-neutral-500 font-semibold font-sans">
                <span>100 000 грн</span>
                <span>300 000 грн</span>
              </div>
            </div>
          </div>

          {/* Grid watches List */}
          <div className="lg:col-span-3">
            {filteredWatches.length === 0 ? (
              <div className="h-96 flex flex-col items-center justify-center gap-4 text-center border border-dashed border-neutral-200 rounded-lg bg-white/40 px-6">
                <p className="text-sm uppercase tracking-widest text-neutral-500 font-display">
                  {t.catalog.noResults}
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-white hover:bg-neutral-50 text-gold-600 border border-neutral-200 px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-colors font-semibold cursor-pointer"
                >
                  {t.catalog.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredWatches.map((watch) => {
                  const isLiked = isInWishlist(watch.id);
                  return (
                    <motion.div
                      key={watch.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="group relative flex flex-col rounded overflow-hidden border border-neutral-200/60 bg-white/60 backdrop-blur hover:border-gold-500/30 transition-all duration-500 hover:shadow-[0_10px_25px_rgba(0,0,0,0.04)]"
                    >
                      {/* Graphics model box */}
                      <Link to={`/product/${watch.id}`} className="h-80 relative overflow-hidden flex items-center justify-center bg-neutral-100/50 block">
                        <img
                          src={watch.image}
                          alt={watch.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />

                        {/* Top quick badges */}
                        <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5">
                          {watch.newArrival && (
                            <span className="text-[8px] font-bold uppercase tracking-widest bg-emerald-500 text-neutral-950 px-2 py-0.5 rounded shadow">
                              New
                            </span>
                          )}
                        </div>
                      </Link>

                      {/* Heart Wishlist button */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleWishlist(watch.id);
                        }}
                        className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full border border-neutral-250 bg-white/85 backdrop-blur flex items-center justify-center text-neutral-600 hover:text-neutral-950 hover:border-neutral-400 transition-colors cursor-pointer"
                      >
                        <Heart size={13} className={isLiked ? 'fill-red-500 text-red-500' : ''} />
                      </button>

                      {/* Info details box */}
                      <div className="p-5 border-t border-neutral-100 bg-white/40 flex-1 flex flex-col justify-between text-left">
                        <div className="space-y-1">
                          <div className="flex justify-between items-start">
                            <Link
                              to={`/product/${watch.id}`}
                              className="text-xs font-semibold tracking-wider text-neutral-850 hover:text-gold-600 transition-colors"
                            >
                              {watch.name}
                            </Link>
                            <span className="text-[11px] font-semibold text-neutral-500 font-sans">
                              {formatPrice(watch.price)}
                            </span>
                          </div>
                          <p className="text-[9px] text-neutral-400 tracking-widest font-medium uppercase mt-0.5">
                            {watch.brand} &bull; {watch.collection}
                          </p>
                        </div>

                        <div className="mt-5 flex gap-2 border-t border-neutral-100/40 pt-3">
                          <Link
                            to={`/product/${watch.id}`}
                            className="flex-1 border border-neutral-200 hover:border-neutral-350 text-neutral-500 hover:text-neutral-800 font-bold py-2 px-3 rounded text-[9px] uppercase tracking-widest transition-colors text-center font-sans"
                          >
                            Details &amp; Build
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3D QUICK PREVIEW MODAL OVERLAY */}
      <AnimatePresence>
        {previewWatch && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewWatch(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 cursor-pointer"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[85vh] md:h-[600px] bg-white border border-neutral-200 rounded-lg overflow-hidden z-50 shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col md:flex-row luxury-glass"
            >
              {/* Close Button */}
              <button
                onClick={() => setPreviewWatch(null)}
                className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer z-30"
              >
                <X size={20} />
              </button>

              {/* Left Side: 3D interactive viewer */}
              <div className="flex-1 h-[40vh] md:h-full relative bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] border-r border-neutral-200/50">
                <WatchViewer
                  dialColor={previewWatch.defaultDial}
                  caseMaterial={previewWatch.defaultCase}
                  strapMaterial={previewWatch.defaultStrap}
                  autoRotate={true}
                  mouseParallax={true}
                  enableZoom={true}
                />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-widest text-neutral-500 pointer-events-none">
                  Drag to rotate &bull; Scroll to zoom
                </div>
              </div>

              {/* Right Side: watch content info details */}
              <div className="w-full md:w-[380px] p-8 flex flex-col justify-between overflow-y-auto text-left">
                <div className="space-y-6">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gold-600 block mb-1">
                      {previewWatch.collection}
                    </span>
                    <h2 className="text-xl font-medium tracking-wider text-neutral-800">
                      {previewWatch.name}
                    </h2>
                    <span className="text-sm font-semibold text-neutral-600 font-sans mt-2 block">
                      {formatPrice(previewWatch.price)}
                    </span>
                  </div>

                  <p className="text-[10px] text-neutral-650 tracking-wider leading-relaxed">
                    {language === 'uk' ? previewWatch.descriptionUk : previewWatch.descriptionEn}
                  </p>

                  {/* Specifications details list */}
                  <div className="space-y-2 border-t border-neutral-200/80 pt-4">
                    <span className="text-[9px] uppercase tracking-widest text-neutral-550 font-bold">
                      Key Specifications
                    </span>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[9px] uppercase tracking-wider text-neutral-600 font-sans">
                      <div>
                        <span className="text-neutral-450 block">Movement</span>
                        <span>{previewWatch.specs.movement.split(' ').slice(0,2).join(' ')}</span>
                      </div>
                      <div>
                        <span className="text-neutral-450 block">Diameter</span>
                        <span>{previewWatch.specs.caseDiameter}</span>
                      </div>
                      <div>
                        <span className="text-neutral-450 block">Case</span>
                        <span>{previewWatch.specs.caseMaterial.split(' ')[0]}</span>
                      </div>
                     <div className="flex justify-between border-b border-neutral-100 pb-2">
  <span className="text-neutral-500">{t.product.specsLabel.waterResistance}</span>
  <span className="text-right break-words max-w-[140px]">{previewWatch.specs.waterResistance}</span>
</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <button
                    onClick={() => {
                      handleQuickAdd(previewWatch);
                      setPreviewWatch(null);
                    }}
                    className="flex-1 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold py-3 px-4 rounded text-[10px] uppercase tracking-widest transition-colors cursor-pointer text-center"
                  >
                    Add to Cart
                  </button>
                  <Link
                    to={`/product/${previewWatch.id}`}
                    onClick={() => setPreviewWatch(null)}
                    className="flex-1 border border-neutral-250 hover:border-gold-500 text-neutral-600 hover:text-neutral-950 font-bold py-3 px-4 rounded text-[10px] uppercase tracking-widest transition-all text-center cursor-pointer"
                  >
                    Bespoke Build
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MOBILE FILTERS MODAL DRAWER OVERLAY */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 lg:hidden cursor-pointer"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed top-0 left-0 h-screen w-[280px] bg-white border-r border-neutral-205 p-6 z-50 lg:hidden flex flex-col justify-between overflow-y-auto text-left"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-neutral-200 pb-3">
                  <span className="text-xs uppercase tracking-widest font-semibold text-neutral-850 flex items-center gap-2">
                    <SlidersHorizontal size={14} className="text-gold-500" />
                    {t.catalog.filters}
                  </span>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="text-neutral-500 hover:text-neutral-800 cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Mobile filters body components mapping */}
                {/* Brand */}
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-neutral-500 font-semibold">
                    {t.catalog.brand}
                  </label>
                  <div className="flex flex-col gap-1">
                    {brands.map((brand) => (
                      <button
                        key={brand}
                        onClick={() => setSelectedBrand(brand)}
                        className={`text-left text-xs uppercase tracking-wider py-1 px-2 rounded transition-colors cursor-pointer ${
                          selectedBrand === brand ? 'bg-gold-500/10 text-gold-600 border-l border-gold-500' : 'text-neutral-500'
                        }`}
                      >
                        {brand === 'All' ? t.catalog.allBrands : brand}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material */}
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-neutral-500 font-semibold">
                    {t.catalog.material}
                  </label>
                  <div className="flex flex-col gap-1">
                    {materials.map((mat) => (
                      <button
                        key={mat}
                        onClick={() => setSelectedMaterial(mat)}
                        className={`text-left text-xs uppercase tracking-wider py-1 px-2 rounded transition-colors cursor-pointer ${
                          selectedMaterial === mat ? 'bg-gold-500/10 text-gold-600 border-l border-gold-500' : 'text-neutral-500'
                        }`}
                      >
                        {mat === 'All' ? t.catalog.allMaterials : t.product.materials[mat]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dial Color */}
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-neutral-500 font-semibold">
                    {t.catalog.dialColor}
                  </label>
                  <div className="flex flex-col gap-1">
                    {colors.map((col) => (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`text-left text-xs uppercase tracking-wider py-1 px-2 rounded transition-colors cursor-pointer ${
                          selectedColor === col ? 'bg-gold-500/10 text-gold-600 border-l border-gold-500' : 'text-neutral-500'
                        }`}
                      >
                        {col === 'All' ? t.catalog.allColors : t.product.dials[col]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-neutral-500 font-semibold">
                    <span>{t.catalog.priceRange}</span>
                    <span className="text-neutral-800 font-sans">{formatPrice(maxPrice)}</span>
                  </div>
                  <input
                    type="range"
                    min="100000"
                    max="300000"
                    step="10000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-gold-500"
                  />
                </div>
              </div>

              <div className="mt-8 flex gap-2">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 border border-neutral-200 text-neutral-500 hover:text-neutral-850 font-bold py-2.5 px-3 rounded text-[9px] uppercase tracking-widest transition-colors text-center cursor-pointer"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 bg-gold-500 text-neutral-950 font-bold py-2.5 px-3 rounded text-[9px] uppercase tracking-widest transition-colors text-center cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
