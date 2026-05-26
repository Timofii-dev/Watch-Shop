import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShieldCheck, Ticket } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

export const CartSidebar: React.FC = () => {
  const {
    isOpen,
    setIsOpen,
    cartItems,
    cartSubtotal,
    cartTotal,
    discount,
    applyPromoCode,
    updateQuantity,
    removeFromCart,
    addToast,
  } = useCart();

  const { t, formatPrice } = useLanguage();
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState('');

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = applyPromoCode(promoInput);
    if (success) {
      addToast(t.cart.promoApplied, 'success');
      setPromoInput('');
    } else {
      addToast(t.cart.promoInvalid, 'error');
    }
  };

  const handleCheckout = () => {
    setIsOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 cursor-pointer"
          />

          {/* Right Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 h-screen w-full sm:w-[480px] bg-white/95 border-l border-neutral-200/50 backdrop-blur-2xl z-50 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h3 className="text-lg tracking-[0.15em] uppercase font-display text-neutral-900">
                  {t.cart.title}
                </h3>
                <span className="text-[10px] text-neutral-550 font-sans border border-neutral-200 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {cartItems.length}
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Item list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center border border-neutral-200 text-neutral-450">
                    <X size={24} />
                  </div>
                  <p className="text-sm uppercase tracking-widest text-neutral-500 font-display">
                    {t.cart.empty}
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cartItems.map((item) => {
                    const uniqueId = `${item.watch.id}-${item.selectedDial}-${item.selectedCase}-${item.selectedStrap}`;
                    return (
                      <motion.div
                        key={uniqueId}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="flex gap-4 p-4 rounded-lg bg-neutral-50/50 border border-neutral-200/60 luxury-glass"
                      >
                        {/* Option details representation */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h4 className="text-sm font-medium tracking-wide text-neutral-850">
                                {item.watch.name}
                              </h4>
                              <span className="text-xs font-semibold text-neutral-600">
                                {formatPrice(item.watch.price * item.quantity)}
                              </span>
                            </div>
                            <span className="text-[10px] uppercase text-gold-600 tracking-widest block mt-0.5">
                              {item.watch.collection}
                            </span>
                            
                            {/* Selected Specifications options details */}
                            <div className="mt-2 space-y-0.5 text-[10px] text-neutral-500 font-sans tracking-wide uppercase">
                              <div>
                                {t.product.caseMaterial}:{' '}
                                <span className="text-neutral-700">
                                  {t.product.materials[item.selectedCase]}
                                </span>
                              </div>
                              <div>
                                {t.product.dialColor}:{' '}
                                <span className="text-neutral-700">
                                  {t.product.dials[item.selectedDial]}
                                </span>
                              </div>
                              <div>
                                {t.product.strapType}:{' '}
                                <span className="text-neutral-700">
                                  {t.product.straps[item.selectedStrap]}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Adjustment row */}
                          <div className="flex justify-between items-center mt-4 pt-2 border-t border-neutral-100">
                            <div className="flex items-center border border-neutral-200 rounded bg-white">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.watch.id,
                                    item.selectedDial,
                                    item.selectedCase,
                                    item.selectedStrap,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1 px-2 text-neutral-500 hover:text-neutral-900 transition-colors"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="text-xs px-2 text-neutral-800 font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.watch.id,
                                    item.selectedDial,
                                    item.selectedCase,
                                    item.selectedStrap,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1 px-2 text-neutral-500 hover:text-neutral-900 transition-colors"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <button
                              onClick={() =>
                                removeFromCart(
                                  item.watch.id,
                                  item.selectedDial,
                                  item.selectedCase,
                                  item.selectedStrap
                                )
                              }
                              className="text-neutral-550 hover:text-red-500 transition-colors p-1"
                              title="Delete Item"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Summary (Sticky checkout) */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-neutral-200 bg-neutral-50/90 backdrop-blur-lg space-y-4">
                {/* Coupon promo code form */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                    />
                    <input
                      type="text"
                      placeholder={t.cart.promoPlaceholder + ' (LUXURY10)'}
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full bg-white border border-neutral-200 rounded px-3 pl-9 py-2 text-xs text-neutral-850 placeholder-neutral-400 focus:outline-none focus:border-gold-500 transition-all font-sans"
                    />
                  </div>
                  <button
                    type="submit"
                    className="border border-neutral-200 hover:border-gold-500 bg-white text-neutral-600 hover:text-neutral-900 px-4 py-2 rounded text-xs transition-colors uppercase tracking-wider font-semibold cursor-pointer"
                  >
                    {t.cart.promoApply}
                  </button>
                </form>

                {/* Pricing Summary list */}
                <div className="space-y-2 text-xs font-sans">
                  <div className="flex justify-between text-neutral-500">
                    <span>{t.cart.subtotal}</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>{t.cart.promoApplied}</span>
                      <span>-{formatPrice(cartSubtotal * discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-500">
                    <span>{t.cart.shipping}</span>
                    <span className="text-gold-600 font-medium uppercase tracking-widest text-[10px]">
                      {t.cart.free}
                    </span>
                  </div>
                  <div className="border-t border-neutral-200 my-2 pt-2 flex justify-between text-sm font-semibold text-neutral-850">
                    <span className="uppercase font-display tracking-widest">
                      {t.cart.total}
                    </span>
                    <span className="font-sans text-base">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                </div>

                {/* Checkout triggers */}
                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold py-3 px-4 rounded text-xs uppercase tracking-[0.2em] transition-colors shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.4)] cursor-pointer text-center"
                  >
                    {t.cart.checkout}
                  </button>
                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-neutral-550 tracking-wider uppercase">
                    <ShieldCheck size={12} className="text-gold-500/60" />
                    <span>Insured value delivery &bull; Swiss Workshop certificate</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
