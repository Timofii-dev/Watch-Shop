import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { Wishlist } from './pages/Wishlist';
import { CartSidebar } from './components/cart/CartSidebar';
import { ToastContainer } from './components/ui/ToastContainer';
import { CursorGlow } from './components/ui/CursorGlow';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Scroll to top on navigation triggers
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppContent: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 text-neutral-900 relative">
      <ScrollToTop />
      
      {/* Dynamic Cursor Glow Backdrop */}
      <CursorGlow />

      {/* Floating Navbar */}
      <Header />

      {/* Shopping Cart Drawer */}
      <CartSidebar />

      {/* Toast Alert Notifications dispatcher */}
      <ToastContainer />

      {/* Core Page Router Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </main>

      {/* Boutique Footer */}
      <Footer />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <AppContent />
          </Router>
        </WishlistProvider>
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;
