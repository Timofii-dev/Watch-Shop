import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { mockWatches } from '../data/watches';
import type { DialColor, CaseMaterial, StrapMaterial, Review } from '../types/watch';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, formatPrice, language } = useLanguage();
  const { addToCart, setIsOpen: setCartOpen, addToast } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Find targeted watch
  const watch = useMemo(() => mockWatches.find((w) => w.id === id), [id]);

  if (!watch) {
    return (
      <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center gap-4 text-center pt-24 text-neutral-900">
        <h2 className="text-xl font-display uppercase tracking-widest text-neutral-500">
          Timepiece Not Found
        </h2>
        <Link
          to="/catalog"
          className="bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold py-2.5 px-6 rounded text-xs uppercase tracking-widest transition-colors cursor-pointer"
        >
          Return to Boutique
        </Link>
      </div>
    );
  }

  // Configuration States (initialized to defaults of the chosen watch)
  const [selectedDial, setSelectedDial] = useState<DialColor>(watch.defaultDial);
  const [selectedCase, setSelectedCase] = useState<CaseMaterial>(watch.defaultCase);
  const [selectedStrap, setSelectedStrap] = useState<StrapMaterial>(watch.defaultStrap);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'reviews'>('details');

  // Interactive 3D vs 2D Schematic mode toggle
  const [viewMode] = useState<'3d' | 'schematic'>('3d');

  // Local reviews input state
  const [reviewsList, setReviewsList] = useState<Review[]>(watch.reviews);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const isLiked = isInWishlist(watch.id);

  // List related watches
  const relatedWatches = useMemo(() => {
    return mockWatches.filter((w) => w.id !== watch.id).slice(0, 3);
  }, [watch.id]);

  const handleAddToCart = () => {
    addToCart(watch, quantity, selectedDial, selectedCase, selectedStrap);
    addToast(t.cart.added, 'success');
    setCartOpen(true);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    const newReview: Review = {
      id: Math.random().toString(36).substring(2, 9),
      author: reviewName,
      rating: reviewRating,
      date: new Date().toISOString().split('T')[0],
      commentEn: reviewComment,
      commentUk: reviewComment,
    };

    setReviewsList((prev) => [newReview, ...prev]);
    setReviewName('');
    setReviewComment('');
    addToast(language === 'uk' ? 'Відгук додано' : 'Review submitted', 'success');
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 pt-24 pb-16 px-6 md:px-12 font-sans relative">
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-[9px] uppercase tracking-[0.25em] text-neutral-500 mb-8 text-left z-10 relative">
        <Link to="/" className="hover:text-neutral-900 transition-colors">Boutique</Link>
        <ChevronRight size={10} className="text-neutral-350" />
        <Link to="/catalog" className="hover:text-neutral-900 transition-colors">Catalog</Link>
        <ChevronRight size={10} className="text-neutral-350" />
        <span className="text-neutral-600">{watch.name}</span>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10">
        
        {/* Left Side: 3D Configurator Viewer Area (7 columns) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="h-[450px] sm:h-[550px] relative bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_75%)] rounded-lg border border-neutral-200 overflow-hidden flex items-center justify-center bg-white">
            
            {/* View Mode Switching */}
         {viewMode === '3d' ? (
  <img
    src={watch.image}
    alt={watch.name}
    className="w-full h-full object-contain p-8"
  />
) : (
              // 2D schematic look (blueprinted style / wireframes overlay)
              <div className="w-full h-full p-8 flex flex-col justify-between text-left font-mono relative bg-neutral-100/50">
                {/* Blueprint lines background overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:20px_20px] opacity-40 pointer-events-none" />
                <div className="relative z-10 text-[9px] uppercase text-gold-600 tracking-[0.2em] font-sans">
                  Manufacture Blueprint // Calibre {watch.specs.movement.split(' ').slice(1,2)}
                </div>
                <div className="relative z-10 flex flex-col gap-4 max-w-sm mt-4 text-xs font-sans text-neutral-600 leading-relaxed uppercase tracking-wider">
                  <div>
                    <span className="text-neutral-450 block">Case Specifications:</span>
                    <span>Diameter: {watch.specs.caseDiameter} / Thickness: {watch.specs.thickness}</span>
                  </div>
                  <div>
                    <span className="text-neutral-450 block">Mechanical escapement:</span>
                    <span>Frequency: 28,800 Alt/H / Jewel: 25 Rubies</span>
                  </div>
                  <div>
                    <span className="text-neutral-450 block">Complication details:</span>
                    <span>Equipped with anti-magnetic balance spring, power reserve: {watch.specs.powerReserve}</span>
                  </div>
                </div>
                <div className="relative z-10 text-[8px] uppercase tracking-widest text-neutral-500 font-sans mt-8">
                  KRONOS HOROLOGY ARCHIVE &bull; GENEVE
                </div>
              </div>
            )}

       
            
            <button
              onClick={() => toggleWishlist(watch.id)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full border border-neutral-200 bg-white/90 backdrop-blur flex items-center justify-center text-neutral-550 hover:text-neutral-900 hover:border-neutral-400 transition-colors cursor-pointer"
            >
              <Heart size={16} className={isLiked ? 'fill-red-500 text-red-500' : ''} />
            </button>
          </div>
          
         
        </div>

        {/* Right Side: Configuration selectors & specs (5 columns) */}
        <div className="lg:col-span-5 text-left flex flex-col justify-between space-y-8">
          
          {/* Title & Metadata */}
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-600 block mb-1">
                {watch.collection}
              </span>
              <h1 className="text-3xl font-light font-display uppercase tracking-wider text-neutral-800">
                {watch.name}
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-gold-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={i < Math.floor(watch.rating) ? 'fill-gold-500' : 'text-neutral-200'}
                    />
                  ))}
                </div>
                <span className="text-[10px] uppercase text-neutral-550 tracking-wider">
                  {watch.rating} ({reviewsList.length} reviews)
                </span>
              </div>
            </div>
            
            <div className="text-2xl font-sans font-semibold text-neutral-800">
              {formatPrice(watch.price)}
            </div>

            <p className="text-xs text-neutral-650 leading-relaxed tracking-widest">
              {language === 'uk' ? watch.taglineUk : watch.taglineEn}
            </p>
          </div>

          {/* WATCH BUILDER / CUSTOMIZER ACCORDION */}
          <div className="border-t border-b border-neutral-200 py-6 space-y-6">
            <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-800 flex items-center gap-1.5 mb-4">
              <span>{t.product.customizerTitle}</span>
            </h3>

            {/* 1. Case material select */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-neutral-505 tracking-widest font-semibold">
                {t.product.caseMaterial}: <span className="text-neutral-800">{t.product.materials[selectedCase]}</span>
              </span>
              <div className="flex gap-3">
                {(['steel', 'rose_gold', 'black_carbon'] as CaseMaterial[]).map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedCase(mat)}
                    className={`px-3 py-2 text-[10px] uppercase tracking-widest border rounded transition-colors cursor-pointer font-semibold ${
                      selectedCase === mat
                        ? 'border-gold-500 text-gold-600 bg-gold-500/5'
                        : 'border-neutral-200 text-neutral-500 hover:text-neutral-800 hover:border-neutral-350'
                    }`}
                  >
                    {t.product.materials[mat]}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Dial Color select */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-neutral-505 tracking-widest font-semibold">
                {t.product.dialColor}: <span className="text-neutral-800">{t.product.dials[selectedDial]}</span>
              </span>
              <div className="flex gap-3">
                {(['emerald', 'blue', 'black', 'skeleton'] as DialColor[]).map((dial) => (
                  <button
                    key={dial}
                    onClick={() => setSelectedDial(dial)}
                    className={`px-3 py-2 text-[10px] uppercase tracking-widest border rounded transition-colors cursor-pointer font-semibold ${
                      selectedDial === dial
                        ? 'border-gold-500 text-gold-600 bg-gold-500/5'
                        : 'border-neutral-200 text-neutral-500 hover:text-neutral-800 hover:border-neutral-350'
                    }`}
                  >
                    {t.product.dials[dial]}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Strap Select */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-neutral-505 tracking-widest font-semibold">
                {t.product.strapType}: <span className="text-neutral-800">{t.product.straps[selectedStrap]}</span>
              </span>
              <div className="flex gap-3">
                {(['steel', 'leather', 'rubber'] as StrapMaterial[]).map((strap) => (
                  <button
                    key={strap}
                    onClick={() => setSelectedStrap(strap)}
                    className={`px-3 py-2 text-[10px] uppercase tracking-widest border rounded transition-colors cursor-pointer font-semibold ${
                      selectedStrap === strap
                        ? 'border-gold-500 text-gold-600 bg-gold-500/5'
                        : 'border-neutral-200 text-neutral-500 hover:text-neutral-800 hover:border-neutral-350'
                    }`}
                  >
                    {t.product.straps[strap]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quantity selector and Cart controls */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-neutral-200 rounded bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-neutral-550 hover:text-neutral-900 transition-colors"
                >
                  -
                </button>
                <span className="px-3 text-xs text-neutral-800 font-medium font-sans">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2.5 text-neutral-550 hover:text-neutral-900 transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold py-3 px-6 rounded text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-[0_5px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_5px_25px_rgba(212,175,55,0.4)] cursor-pointer font-sans"
              >
                <ShoppingBag size={14} />
                <span>{t.product.addToCart}</span>
              </button>
            </div>

          
          </div>
        </div>
      </div>

      {/* TABS FOR DETAILS, SPECS, AND REVIEWS */}
      <section className="max-w-7xl mx-auto mt-24 border-t border-neutral-200 pt-10 text-left">
        {/* Tab Headers */}
        <div className="flex border-b border-neutral-200 pb-2 gap-8 mb-8">
          {(['details', 'specs', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs uppercase tracking-[0.2em] font-medium pb-2 relative transition-colors cursor-pointer ${
                activeTab === tab ? 'text-neutral-900' : 'text-neutral-500 hover:text-neutral-800'
              }`}
            >
              {tab === 'details' ? t.product.details : tab === 'specs' ? t.product.specs : t.product.reviews}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-500 shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="min-h-[200px]">
          {/* Details */}
          {activeTab === 'details' && (
            <div className="max-w-3xl space-y-4">
              <p className="text-xs sm:text-sm text-neutral-650 leading-relaxed tracking-widest font-sans">
                {language === 'uk' ? watch.descriptionUk : watch.descriptionEn}
              </p>
            </div>
          )}

{/* Specifications */}
{activeTab === 'specs' && (
  <div className="max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 text-xs uppercase tracking-wider text-neutral-650 font-sans border border-neutral-250 p-8 rounded bg-white/50 backdrop-blur">
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.caseMaterial}</span>
      <span className="text-right break-words">{watch.specs.caseMaterial}</span>
    </div>
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.caseDiameter}</span>
      <span className="text-right break-words">{watch.specs.caseDiameter}</span>
    </div>
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.thickness}</span>
      <span className="text-right break-words">{watch.specs.thickness}</span>
    </div>
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.glass}</span>
      <span className="text-right break-words">{watch.specs.glass}</span>
    </div>
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.movement}</span>
      <span className="text-right break-words">{watch.specs.movement}</span>
    </div>
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.waterResistance}</span>
      <span className="text-right break-words">{watch.specs.waterResistance}</span>
    </div>
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.powerReserve}</span>
      <span className="text-right break-words">{watch.specs.powerReserve}</span>
    </div>
    <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2">
      <span className="text-neutral-500 shrink-0">{t.product.specsLabel.strapMaterial}</span>
      <span className="text-right break-words">{watch.specs.strapMaterial}</span>
    </div>
  </div>
)}

          {/* Reviews list & guestbook submission form */}
          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Form Guestbook */}
              <div className="lg:col-span-5 p-6 rounded bg-white/60 border border-neutral-200 luxury-glass">
                <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-850 mb-6">
                  {t.product.writeReview}
                </h3>
                <form onSubmit={handleAddReview} className="space-y-4 font-sans text-xs">
                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold block">
                      {t.product.author}
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="w-full bg-white border border-neutral-250 rounded px-3 py-2.5 text-neutral-900 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold block">
                      {t.product.rating}
                    </label>
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="bg-white border border-neutral-250 rounded px-3 py-2.5 text-neutral-900 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer w-full"
                    >
                      {[5, 4, 3, 2, 1].map((num) => (
                        <option key={num} value={num}>
                          {num} Stars
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold block">
                      {t.product.comment}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full bg-white border border-neutral-250 rounded px-3 py-2.5 text-neutral-900 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:border-gold-500 font-bold py-3 px-4 rounded text-[10px] uppercase tracking-widest transition-colors cursor-pointer mt-4"
                  >
                    {t.product.submitReview}
                  </button>
                </form>
              </div>

              {/* Reviews list */}
              <div className="lg:col-span-7 space-y-6">
                {reviewsList.length === 0 ? (
                  <p className="text-xs uppercase tracking-widest text-neutral-500 font-sans">
                    No reviews yet. Be the first to leave your feedback.
                  </p>
                ) : (
                  reviewsList.map((review) => (
                    <div
                      key={review.id}
                      className="border-b border-neutral-900/60 pb-6 flex flex-col gap-3"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                            {review.author}
                          </h4>
                          <span className="text-[9px] text-neutral-500 font-sans tracking-wide">
                            {review.date}
                          </span>
                        </div>
                        <div className="flex text-gold-500">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={10}
                              className={i < review.rating ? 'fill-gold-500' : 'text-neutral-800'}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed font-sans tracking-wider">
                        {language === 'uk' ? review.commentUk : review.commentEn}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* RELATED TIMEPIECES */}
      <section className="max-w-7xl mx-auto mt-24 border-t border-neutral-200 pt-10 text-left">
        <h3 className="text-xs uppercase tracking-[0.25em] font-bold text-neutral-800 mb-8">
          {t.product.relatedProducts}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedWatches.map((rel) => {
            const relLiked = isInWishlist(rel.id);
            return (
              <div
                key={rel.id}
                className="group relative flex flex-col rounded border border-neutral-200 bg-white/60 hover:border-gold-500/25 transition-all duration-300"
              >
                <div className="h-64 relative overflow-hidden flex items-center justify-center bg-neutral-100/50">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Actions overlay button */}
                  <div className="absolute inset-0 bg-neutral-900/5 group-hover:bg-neutral-900/15 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link
                      to={`/product/${rel.id}`}
                      className="border border-neutral-200 hover:border-gold-500 bg-white/95 text-neutral-600 hover:text-neutral-900 px-4 py-2 rounded text-[9px] uppercase tracking-widest font-bold shadow"
                    >
                      Bespoke Build
                    </Link>
                  </div>

                  <button
                    onClick={() => toggleWishlist(rel.id)}
                    className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full border border-neutral-250 bg-white/80 backdrop-blur flex items-center justify-center text-neutral-500 hover:text-neutral-900 hover:border-neutral-400 transition-colors cursor-pointer"
                  >
                    <Heart size={13} className={relLiked ? 'fill-red-500 text-red-500' : ''} />
                  </button>
                </div>

                <div className="p-4 border-t border-neutral-100 bg-white/40 text-left flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-850 tracking-wider">
                      {rel.name}
                    </h4>
                    <span className="text-[9px] uppercase text-neutral-450 tracking-widest font-medium mt-0.5 block">
                      {rel.brand} &bull; {rel.collection}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-neutral-600 font-sans">
                    {formatPrice(rel.price)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
