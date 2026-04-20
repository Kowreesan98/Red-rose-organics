'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { ShoppingCart, Truck, CreditCard, Shield, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { products, getBadgeColor } from '@/lib/products';
import { useCart } from '@/components/providers/CartProvider';
import { fadeInUp, staggerContainer, slideInLeft } from '@/lib/animations';

const deliveryBadges = [
  { icon: Truck, label: 'Island-wide Delivery' },
  { icon: CreditCard, label: 'Secure Payment' },
  { icon: Shield, label: 'Organic Certified' },
];

export default function FeaturedProducts() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { addItem } = useCart();

  const handleAddToCart = (product: (typeof products)[0]) => {
    addItem(product);
    toast.success(`${product.name} added to cart!`, {
      duration: 2500,
      style: {
        background: '#1a4a1a',
        color: '#fff',
        border: '1px solid #3a9e3a',
        borderRadius: '12px',
      },
      iconTheme: { primary: '#5cb85c', secondary: '#0d2b0d' },
    });
  };

  return (
    <section
      id="products"
      ref={ref}
      className="relative bg-cream py-20 sm:py-24 lg:py-32 dot-grid-light"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 xl:px-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16 xl:gap-20">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-6 lg:sticky lg:top-24 lg:w-80 lg:self-start xl:w-96"
          >
            <motion.div variants={slideInLeft} className="flex items-center gap-2">
              <div className="h-px w-8 bg-brand-500" />
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Our Products
              </span>
            </motion.div>

            <motion.h2
              variants={slideInLeft}
              className="font-playfair text-3xl font-bold text-brand-900 leading-tight sm:text-4xl"
            >
              Nourish Your{' '}
              <em className="not-italic text-brand-600">Plants & Soil</em>
            </motion.h2>

            <motion.p variants={slideInLeft} className="text-brand-800/70 leading-relaxed text-sm sm:text-base">
              Each product is carefully processed and quality-tested to deliver maximum plant nutrition.
              Certified organic, sustainable, and made with care in Sri Lanka.
            </motion.p>

            <motion.div variants={slideInLeft} className="flex flex-col gap-3">
              {deliveryBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 rounded-xl border border-brand-200 bg-white px-4 py-3 shadow-sm"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100">
                    <badge.icon className="h-4 w-4 text-brand-600" />
                  </div>
                  <span className="text-sm font-medium text-brand-800">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex-1 grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="group relative overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm hover:border-brand-300 hover:shadow-md transition-all duration-300"
              >
                <div
                  className="relative flex h-48 items-center justify-center overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${product.gradientFrom}, ${product.gradientTo})`,
                  }}
                >
                  <div className="absolute inset-0 dot-grid-overlay opacity-40" />
                  <span className="relative z-10 text-6xl select-none">{product.emoji}</span>

                  <div className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-bold ${getBadgeColor(product.badge)}`}>
                    {product.badge}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="mb-1.5 font-playfair text-lg font-bold text-brand-900 leading-tight">
                    {product.name}
                  </h3>
                  <p className="mb-4 text-sm text-brand-700/70 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.features.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-brand-200 bg-brand-50 px-2 py-0.5 text-xs text-brand-700"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-playfair text-xl font-bold text-brand-900">
                        LKR {product.price.toLocaleString()}
                      </span>
                      <span className="ml-1 text-xs text-brand-500">/ {product.weight}</span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleAddToCart(product)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white shadow-md hover:bg-brand-500 transition-colors"
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <Plus className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
