'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';

// WhatsApp icon SVG since lucide doesn't have the exact brand icon
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12.004 2.012c-5.467 0-9.914 4.444-9.914 9.912 0 1.745.457 3.447 1.326 4.945L2 21.996l5.263-1.38c1.455.795 3.1 1.215 4.74 1.215 5.464 0 9.91-4.444 9.91-9.912 0-5.468-4.446-9.907-9.908-9.907zm5.405 14.28c-.226.634-1.28 1.189-1.786 1.258-.456.064-.99.123-3.23-.805-2.695-1.116-4.42-3.86-4.557-4.044-.136-.184-1.087-1.448-1.087-2.766 0-1.317.683-1.965.932-2.235.25-.268.544-.336.726-.336.182 0 .363.003.522.01.173.008.406-.067.635.485.238.571.815 1.993.888 2.14.073.146.122.317.031.5-.09.183-.136.297-.272.457-.136.16-.285.342-.408.468-.13.132-.27.275-.122.531.148.256.66 1.09 1.417 1.764.975.867 1.794 1.134 2.052 1.268.258.134.408.113.562-.061.154-.174.66-.768.837-1.032.176-.264.351-.22.585-.133.233.087 1.472.694 1.726.82.254.126.423.189.486.293.063.104.063.606-.163 1.24z" />
  </svg>
);

export default function FloatingButtons() {
  const { totalItems } = useCart();
  const pathname = usePathname();
  const router = useRouter();

  // Hide on certain pages if needed, specifically instructed to hide cart on /cart
  const isCartPage = pathname === '/cart';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse gap-3">
      {/* Button 1 (bottom) — WhatsApp */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 300 }}
        className="group relative"
      >
        <a
          href="https://wa.me/94712345678"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:bg-[#128C7E] transition-all duration-300 w-[52px] h-[52px]"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
        <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-brand-900 text-white text-xs rounded-lg px-3 py-1.5 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
          Chat on WhatsApp
        </div>
      </motion.div>

      {/* Button 2 (above WhatsApp) — Cart */}
      {!isCartPage && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.4, type: 'spring', stiffness: 300 }}
          className="group relative"
        >
          <button
            onClick={() => router.push('/cart')}
            className="relative flex items-center justify-center rounded-full bg-brand-700 text-white shadow-lg shadow-brand-900/40 hover:bg-brand-600 transition-all duration-300 w-[52px] h-[52px]"
            aria-label="View cart"
          >
            <ShoppingCart className="h-[22px] w-[22px]" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: [1.3, 1], opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-400 text-brand-900 text-[10px] font-bold shadow-sm"
                >
                  {totalItems > 9 ? '9+' : totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-brand-900 text-white text-xs rounded-lg px-3 py-1.5 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
            View Cart
          </div>
        </motion.div>
      )}
    </div>
  );
}
