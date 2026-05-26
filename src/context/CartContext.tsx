import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Watch, CartItem, DialColor, CaseMaterial, StrapMaterial } from '../types/watch';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartTotal: number;
  promoCode: string;
  discount: number;
  isOpen: boolean;
  toasts: Toast[];
  setIsOpen: (isOpen: boolean) => void;
  addToCart: (watch: Watch, quantity: number, dial: DialColor, casing: CaseMaterial, strap: StrapMaterial) => void;
  removeFromCart: (watchId: string, dial: DialColor, casing: CaseMaterial, strap: StrapMaterial) => void;
  updateQuantity: (watchId: string, dial: DialColor, casing: CaseMaterial, strap: StrapMaterial, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kronos-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [promoCode, setPromoCode] = useState<string>(() => {
    return localStorage.getItem('kronos-promo') || '';
  });
  const [discount, setDiscount] = useState<number>(() => {
    const code = localStorage.getItem('kronos-promo');
    return code === 'LUXURY10' ? 0.1 : 0;
  });
  const [isOpen, setIsOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    localStorage.setItem('kronos-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('kronos-promo', promoCode);
  }, [promoCode]);

  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (
    watch: Watch,
    quantity: number,
    dial: DialColor,
    casing: CaseMaterial,
    strap: StrapMaterial
  ) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.watch.id === watch.id &&
          item.selectedDial === dial &&
          item.selectedCase === casing &&
          item.selectedStrap === strap
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      } else {
        return [...prevItems, { watch, quantity, selectedDial: dial, selectedCase: casing, selectedStrap: strap }];
      }
    });
  };

  const removeFromCart = (watchId: string, dial: DialColor, casing: CaseMaterial, strap: StrapMaterial) => {
    setCartItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(
            item.watch.id === watchId &&
            item.selectedDial === dial &&
            item.selectedCase === casing &&
            item.selectedStrap === strap
          )
      )
    );
  };

  const updateQuantity = (
    watchId: string,
    dial: DialColor,
    casing: CaseMaterial,
    strap: StrapMaterial,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(watchId, dial, casing, strap);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.watch.id === watchId &&
        item.selectedDial === dial &&
        item.selectedCase === casing &&
        item.selectedStrap === strap
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setPromoCode('');
    setDiscount(0);
  };

  const applyPromoCode = (code: string): boolean => {
    const sanitized = code.trim().toUpperCase();
    if (sanitized === 'LUXURY10') {
      setPromoCode('LUXURY10');
      setDiscount(0.1);
      return true;
    }
    return false;
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const cartSubtotal = cartItems.reduce((total, item) => total + item.watch.price * item.quantity, 0);
  
  const cartTotal = Math.round(cartSubtotal * (1 - discount));

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        cartTotal,
        promoCode,
        discount,
        isOpen,
        toasts,
        setIsOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyPromoCode,
        addToast,
        removeToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
