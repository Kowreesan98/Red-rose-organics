'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trash2, Minus, Plus, Leaf, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import OrderSummaryCard from '@/components/OrderSummaryCard';
import { useCart } from '@/components/providers/CartProvider';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function CartPage() {
  const { items, totalPrice, updateQuantity, removeItem } = useCart();

  return (
    <main className="min-h-screen bg-gray-50/50">
      <Navbar />

      {/* Hero Band */}
      <section className="bg-brand-800 dot-grid-overlay pt-28 pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-4 text-sm">
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/40 mx-2">→</span>
            <span className="text-white">Shopping Cart</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-white">
            Shopping Cart
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            /* Empty Cart State */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-24 h-24 rounded-full bg-brand-50 flex items-center justify-center mb-6">
                <Leaf className="h-12 w-12 text-brand-400" />
              </div>
              <h2 className="font-playfair text-2xl font-bold text-brand-900 mb-3">
                Your cart is empty
              </h2>
              <p className="text-gray-500 mb-8 max-w-sm">
                Discover our organic products and start growing.
              </p>
              <Link
                href="/#products"
                className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-brand-900 font-semibold rounded-full px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Shop Products
              </Link>
            </motion.div>
          ) : (
            <div className="lg:grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="lg:col-span-2 space-y-0"
              >
                <div className="rounded-2xl bg-white border border-gray-100 shadow-sm overflow-hidden">
                  {items.map((item, idx) => (
                    <motion.div
                      key={item.product.id}
                      variants={fadeInUp}
                      className={`flex items-center gap-4 p-4 sm:p-5 ${
                        idx < items.length - 1 ? 'border-b border-gray-100' : ''
                      }`}
                    >
                      {/* Product Thumbnail */}
                      <div className="flex-shrink-0 w-[60px] h-[60px] rounded-xl bg-brand-50 flex items-center justify-center text-2xl">
                        {item.product.emoji}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-brand-900 text-sm sm:text-base truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-500">{item.product.weight}</p>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold text-brand-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Line Price */}
                      <div className="hidden sm:block w-24 text-right">
                        <span className="font-semibold text-brand-700 text-sm">
                          LKR{' '}
                          {(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href="/#products"
                    className="inline-flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Continue Shopping
                  </Link>
                </div>
              </motion.div>

              {/* Order Summary (sticky on desktop) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-8 lg:mt-0"
              >
                <div className="sticky top-24">
                  <OrderSummaryCard subtotal={totalPrice} />
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
