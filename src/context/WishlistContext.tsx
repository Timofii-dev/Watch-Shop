import React, { createContext, useContext, useState, useEffect } from 'react';
import { useCart } from './CartContext';
import { useLanguage } from './LanguageContext';

interface WishlistContextType {
  wishlist: string[];
  toggleWishlist: (watchId: string, silent?: boolean) => void;
  isInWishlist: (watchId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('kronos-wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const { addToast } = useCart();
  const { language } = useLanguage();

  useEffect(() => {
    localStorage.setItem('kronos-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

const toggleWishlist = (watchId: string, silent: boolean = false) => {
  const isAlreadyIn = wishlist.includes(watchId);
  
  if (!silent) {
    addToast(
      isAlreadyIn
        ? (language === 'uk' ? 'Вилучено з обраного' : 'Removed from wishlist')
        : (language === 'uk' ? 'Додано в обране' : 'Added to wishlist'),
      isAlreadyIn ? 'info' : 'success'
    );
  }

  setWishlist((prev) =>
    prev.includes(watchId)
      ? prev.filter((id) => id !== watchId)
      : [...prev, watchId]
  );
};

  const isInWishlist = (watchId: string) => wishlist.includes(watchId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
