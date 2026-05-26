import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useCart();

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          // Determine icon & color schemes
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';
          
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto w-full p-4 rounded bg-neutral-925/90 border border-neutral-900 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md flex items-center justify-between gap-3 text-xs tracking-wider"
              style={{
                boxShadow: isSuccess 
                  ? '0 4px 20px rgba(16, 185, 129, 0.08), 0 0 1px rgba(16, 185, 129, 0.4)' 
                  : isError 
                    ? '0 4px 20px rgba(239, 68, 68, 0.08), 0 0 1px rgba(239, 68, 68, 0.4)' 
                    : '0 4px 20px rgba(212, 175, 55, 0.08), 0 0 1px rgba(212, 175, 55, 0.4)'
              }}
            >
              <div className="flex items-center gap-2.5">
                {isSuccess && (
                  <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                )}
                {isError && (
                  <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                )}
                {!isSuccess && !isError && (
                  <Info size={16} className="text-gold-500 flex-shrink-0" />
                )}
                <span className="text-neutral-200 font-sans font-medium uppercase text-[10px]">
                  {toast.message}
                </span>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-neutral-500 hover:text-white transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
