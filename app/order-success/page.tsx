'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useCart } from '@/components/providers/CartProvider';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const { totalPrice, clearCart } = useCart();
  const [orderAmount, setOrderAmount] = useState(0);
  const [orderRef, setOrderRef] = useState('');

  const method = searchParams.get('method');

  // Need to capture the total before clearing
  useEffect(() => {
    // Adding delivery fee logic matching the checkout
    const finalAmount = totalPrice >= 3500 ? totalPrice : totalPrice > 0 ? totalPrice + 350 : 0;
    if (finalAmount > 0) {
      setOrderAmount(finalAmount);
    }
    
    // Generate reference
    setOrderRef(Math.random().toString(36).substring(2, 10).toUpperCase());

    if (method === 'payhere') {
      clearCart();
    }
    // COD already cleared cart in checkout
  }, [method, clearCart, totalPrice]);

  return (
    <div className="flex flex-col items-center justify-center text-center px-4">
      {/* 1. Animated green checkmark circle */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mb-8"
      >
        <div className="w-16 h-16 rounded-full bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <Check className="h-8 w-8 text-white stroke-[3]" />
        </div>
      </motion.div>

      {/* 2. Order Placed text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <h1 className="font-playfair text-4xl font-bold text-brand-900 mb-4">
          Order Placed!
        </h1>

        {/* 3. Dynamic Message */}
        <p className="text-gray-600 mb-2">
          {method === 'cod' ? (
            <span>
              Your order is confirmed. Pay{' '}
              <span className="font-semibold text-brand-900">
                LKR {orderAmount > 0 ? orderAmount.toLocaleString() : '[Amount]'}
              </span>{' '}
              when it arrives.
            </span>
          ) : (
            <span>Payment successful. Your order is on its way!</span>
          )}
        </p>

        {/* 4. Order Reference */}
        <p className="text-gray-500 font-mono text-sm bg-gray-100 px-4 py-2 rounded-lg inline-block mb-10 border border-gray-200">
          Order Ref: <span className="font-bold text-brand-900">{orderRef}</span>
        </p>

        {/* 5. Continue Shopping Button */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-gold-400 hover:bg-gold-300 text-brand-900 font-semibold rounded-full px-8 py-4 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <section className="flex-1 flex flex-col items-center justify-center py-24 md:py-32 mt-16">
        <Suspense fallback={<div className="h-64 flex items-center justify-center">Loading...</div>}>
          <OrderSuccessContent />
        </Suspense>
      </section>

      <Footer />
    </main>
  );
}
