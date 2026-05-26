import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { mockWatches } from '../data/watches';

export const Wishlist: React.FC = () => {
  const { t, formatPrice } = useLanguage();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart, setIsOpen: setCartOpen, addToast } = useCart();

  // Find all watches that are in the user's wishlist
  const wishlistedWatches = mockWatches.filter((watch) => wishlist.includes(watch.id));

  const handleAddFromWishlist = (watch: typeof mockWatches[0]) => {
    addToCart(watch, 1, watch.defaultDial, watch.defaultCase, watch.defaultStrap);
    addToast(t.cart.added, 'success');
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 pt-24 pb-16 px-6 md:px-12 font-sans relative">
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Header */}
        <div className="text-left space-y-2 border-b border-neutral-200 pb-6">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gold-600 font-semibold">Your Favorites</span>
          <h1 className="text-3xl sm:text-4xl font-light font-display uppercase tracking-widest">{t.nav.wishlist}</h1>
        </div>

        {wishlistedWatches.length === 0 ? (
          <div className="h-96 flex flex-col items-center justify-center gap-4 text-center border border-dashed border-neutral-200 rounded-lg bg-white/40 px-6">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center border border-neutral-200 text-neutral-400">
              <Heart size={24} />
            </div>
            <p className="text-sm uppercase tracking-widest text-neutral-500 font-display">
              Your wishlist vault is empty.
            </p>
            <Link
              to="/catalog"
              className="bg-white hover:bg-neutral-50 text-gold-600 border border-neutral-200 px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-colors font-semibold cursor-pointer"
            >
              Go to Boutique
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlistedWatches.map((watch) => (
              <div
                key={watch.id}
                className="group relative flex flex-col rounded overflow-hidden border border-neutral-200/60 bg-white/60 backdrop-blur hover:border-gold-500/30 transition-all duration-300"
              >
                {/* 3D Viewer container replaced with static image */}
                <div className="h-80 relative overflow-hidden flex items-center justify-center bg-neutral-100/50">
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Absolute remove button */}
                  <button
                    onClick={() => toggleWishlist(watch.id)}
                    className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full border border-neutral-200 bg-white/90 hover:bg-red-500/10 hover:border-red-500/30 text-neutral-500 hover:text-red-500 transition-colors flex items-center justify-center cursor-pointer"
                    title="Remove from favorites"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                {/* Metadata content */}
                <div className="p-5 border-t border-neutral-100 bg-white/40 text-left flex-1 flex flex-col justify-between">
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
                    <span className="text-[9px] uppercase text-neutral-400 tracking-widest font-medium block mt-0.5">
                      {watch.brand} &bull; {watch.collection}
                    </span>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() => handleAddFromWishlist(watch)}
                      className="flex-1 bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold py-2.5 px-3 rounded text-[9px] uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                    >
                      <ShoppingBag size={12} />
                      <span>Add to Cart</span>
                    </button>
                    <Link
                      to={`/product/${watch.id}`}
                      className="flex-1 border border-neutral-200 hover:border-neutral-300 text-neutral-600 hover:text-neutral-950 font-bold py-2.5 px-3 rounded text-[9px] uppercase tracking-widest transition-colors text-center cursor-pointer"
                    >
                      Bespoke Config
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
