import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Sparkles, CreditCard, Wallet, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

export const Checkout: React.FC = () => {
  const { cartItems, cartSubtotal, cartTotal, discount, clearCart } = useCart();
  const { t, formatPrice } = useLanguage();

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto'>('card');
  
  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Success order trigger
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [generatedOrderNum, setGeneratedOrderNum] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = t.checkout.validation.name;
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = t.checkout.validation.email;
    if (!phone.trim()) newErrors.phone = t.checkout.validation.phone;
    if (!address.trim()) newErrors.address = t.checkout.validation.address;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate order number
    const orderNum = `KRN-${Math.floor(1000000 + Math.random() * 9000000)}-UA`;
    setGeneratedOrderNum(orderNum);
    setOrderSuccess(true);
    
    // Blast gorgeous confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#d4af37', '#ffffff', '#e5c158', '#94a3b8']
    });

    // Clear cart context
    clearCart();
  };

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center pt-24 pb-16 px-6 font-sans text-neutral-900">
        <div className="absolute top-0 left-0 w-full h-[50vh] bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.04)_0%,transparent_60%)] pointer-events-none" />

        <div className="max-w-md w-full p-8 rounded-lg bg-white/60 border border-neutral-200 glow-border-animate luxury-glass text-center space-y-6 relative z-10">
          <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/30 mx-auto flex items-center justify-center text-gold-600">
            <Sparkles size={28} />
          </div>
          
          <h2 className="text-2xl font-light font-display uppercase tracking-widest text-neutral-800">
            {t.checkout.successTitle}
          </h2>
          
          <div className="bg-neutral-50 border border-neutral-200 rounded p-4 text-xs font-mono space-y-1">
            <span className="text-neutral-500 uppercase tracking-widest">{t.checkout.orderNumber}</span>
            <div className="text-sm font-bold text-gold-605 tracking-wider">{generatedOrderNum}</div>
          </div>

          <p className="text-xs text-neutral-600 leading-relaxed tracking-wider">
            {t.checkout.successDesc}
          </p>

          <Link
            to="/catalog"
            className="block w-full bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold py-3.5 px-4 rounded text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer text-center font-sans"
          >
            {t.checkout.continueShopping}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 pt-24 pb-16 px-6 md:px-12 font-sans select-none relative">
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.02)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Title */}
        <div className="text-left space-y-2">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gold-600 font-semibold">Haute Horlogerie Acquisition</span>
          <h1 className="text-3xl sm:text-4xl font-light font-display uppercase tracking-widest">{t.checkout.title}</h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="h-96 flex flex-col items-center justify-center gap-4 text-center border border-dashed border-neutral-200 rounded-lg bg-white/40 px-6">
            <p className="text-sm uppercase tracking-widest text-neutral-500 font-display">
              No items in your acquisition basket.
            </p>
            <Link
              to="/catalog"
              className="bg-white hover:bg-neutral-50 text-gold-605 border border-neutral-200 px-6 py-2.5 rounded text-xs uppercase tracking-widest transition-colors font-semibold cursor-pointer"
            >
              Go to Boutique
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            
            {/* Form Fields Column (7 columns) */}
            <div className="lg:col-span-7 space-y-8">
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                
                {/* 1. Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-700 font-semibold border-b border-neutral-200 pb-2">
                    {t.checkout.contactInfo}
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 text-xs">
                      <label className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
                        {t.checkout.fullName}
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full bg-white border ${
                          errors.name ? 'border-red-500/50' : 'border-neutral-200'
                        } focus:border-gold-500 rounded px-4 py-2.5 text-xs text-neutral-900 focus:outline-none transition-colors`}
                      />
                      {errors.name && <span className="text-[9px] text-red-500">{errors.name}</span>}
                    </div>
 
                    <div className="space-y-1 text-xs">
                      <label className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
                        {t.checkout.email}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full bg-white border ${
                          errors.email ? 'border-red-500/50' : 'border-neutral-200'
                        } focus:border-gold-500 rounded px-4 py-2.5 text-xs text-neutral-900 focus:outline-none transition-colors`}
                      />
                      {errors.email && <span className="text-[9px] text-red-500">{errors.email}</span>}
                    </div>
                  </div>
 
                  <div className="space-y-1 text-xs max-w-sm">
                    <label className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
                      {t.checkout.phone}
                    </label>
                    <input
                      type="tel"
                      placeholder="+380"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full bg-white border ${
                        errors.phone ? 'border-red-500/50' : 'border-neutral-200'
                      } focus:border-gold-500 rounded px-4 py-2.5 text-xs text-neutral-900 focus:outline-none transition-colors`}
                    />
                    {errors.phone && <span className="text-[9px] text-red-500">{errors.phone}</span>}
                  </div>
                </div>
 
                {/* 2. Insured Shipping */}
                <div className="space-y-4">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-700 font-semibold border-b border-neutral-200 pb-2">
                    {t.checkout.shippingInfo}
                  </h3>
                  <div className="space-y-1 text-xs">
                    <label className="text-[10px] text-neutral-500 uppercase tracking-widest font-semibold">
                      {t.checkout.address}
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full bg-white border ${
                        errors.address ? 'border-red-500/50' : 'border-neutral-200'
                      } focus:border-gold-500 rounded px-4 py-2.5 text-xs text-neutral-900 focus:outline-none transition-colors`}
                    />
                    {errors.address && <span className="text-[9px] text-red-500">{errors.address}</span>}
                  </div>
                </div>
 
                {/* 3. Payment Method */}
                <div className="space-y-4">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-700 font-semibold border-b border-neutral-200 pb-2">
                    {t.checkout.paymentMethod}
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded border text-left flex gap-3 items-start cursor-pointer transition-colors ${
                        paymentMethod === 'card'
                          ? 'border-gold-500 bg-gold-500/5'
                          : 'border-neutral-200 bg-white/40 hover:border-neutral-300'
                      }`}
                    >
                      <CreditCard className="text-gold-600 flex-shrink-0 mt-0.5" size={16} />
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-neutral-800">{t.checkout.card}</div>
                        <div className="text-[10px] text-neutral-500 leading-relaxed tracking-wider uppercase font-sans">
                          Pay securely via premium Visa / Mastercard gateway.
                        </div>
                      </div>
                    </button>
 
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('crypto')}
                      className={`p-4 rounded border text-left flex gap-3 items-start cursor-pointer transition-colors ${
                        paymentMethod === 'crypto'
                          ? 'border-gold-500 bg-gold-500/5'
                          : 'border-neutral-200 bg-white/40 hover:border-neutral-300'
                      }`}
                    >
                      <Wallet className="text-gold-600 flex-shrink-0 mt-0.5" size={16} />
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-neutral-800">{t.checkout.delivery}</div>
                        <div className="text-[10px] text-neutral-500 leading-relaxed tracking-wider uppercase font-sans">
                          Pay using USDC / Bitcoin or Cash on hand upon insured carrier arrival.
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
 
                <div className="pt-4 border-t border-neutral-200">
                  <button
                    type="submit"
                    className="w-full bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold py-4 px-8 rounded text-xs uppercase tracking-[0.25em] transition-all shadow-[0_5px_25px_rgba(212,175,55,0.3)] cursor-pointer text-center"
                  >
                    {t.checkout.placeOrder}
                  </button>
                </div>
              </form>
            </div>
 
            {/* Order Summary Details Column (5 columns) */}
            <div className="lg:col-span-5 p-8 rounded-lg bg-white/60 border border-neutral-200 luxury-glass space-y-6">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-850 font-semibold border-b border-neutral-200 pb-3">
                {t.checkout.orderSummary}
              </h3>
 
              {/* Items List */}
              <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {cartItems.map((item) => {
                  const uniqueId = `${item.watch.id}-${item.selectedDial}-${item.selectedCase}-${item.selectedStrap}`;
                  return (
                    <div key={uniqueId} className="flex justify-between items-center text-xs">
                      <div>
                        <div className="font-semibold text-neutral-800">{item.watch.name}</div>
                        <div className="text-[9px] uppercase text-neutral-500 tracking-wider mt-0.5">
                          {t.product.materials[item.selectedCase]} &bull; {t.product.dials[item.selectedDial]} &bull; x{item.quantity}
                        </div>
                      </div>
                      <span className="font-sans font-medium text-neutral-600">
                        {formatPrice(item.watch.price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>
 
              {/* Pricing Math list */}
              <div className="space-y-2 border-t border-neutral-200 pt-4 text-xs font-sans">
                <div className="flex justify-between text-neutral-500">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount (LUXURY10)</span>
                    <span>-{formatPrice(cartSubtotal * discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-500">
                  <span>Insured Delivery</span>
                  <span className="text-gold-600 uppercase tracking-widest text-[9px] font-medium">Free</span>
                </div>
                
                <div className="border-t border-neutral-200 pt-3 flex justify-between text-sm font-semibold text-neutral-850">
                  <span className="uppercase font-display tracking-widest">Total Cost</span>
                  <span className="font-sans text-base text-gold-600 font-bold">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>
 
              {/* Certification trust badge */}
              <div className="border-t border-neutral-200 pt-4 space-y-3 text-[10px] text-neutral-500 uppercase tracking-wider leading-relaxed">
                <div className="flex gap-2.5 items-start">
                  <Truck size={14} className="text-gold-600 mt-0.5 flex-shrink-0" />
                  <span>Insured carrier delivery directly from Geneva workshop to your door</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <ShieldCheck size={14} className="text-gold-600 mt-0.5 flex-shrink-0" />
                  <span>Chronometer accuracy certificate and 5-year guarantee card included</span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <Calendar size={14} className="text-gold-600 mt-0.5 flex-shrink-0" />
                  <span>Handcrafted time: 400+ hours of calibration &amp; fine-chamfering</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
