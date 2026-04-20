'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { scaleIn, staggerContainer, fadeInUp } from '@/lib/animations';

export default function CtaBand() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: 'linear-gradient(135deg, #1e5c1e 0%, #1a4a1a 100%)' }}
    >
      <div className="absolute inset-0 dot-grid-overlay" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(58,158,58,0.2) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-16 xl:px-24 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeInUp} className="mb-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Start Today
            </span>
          </motion.div>

          <motion.h2
            variants={scaleIn}
            className="mb-5 font-playfair text-3xl font-bold text-white sm:text-4xl lg:text-5xl leading-tight"
          >
            Start Your{' '}
            <em className="not-italic text-gold-400">Organic Journey</em>
            <br />
            Today.
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mb-8 text-white/70 max-w-lg mx-auto leading-relaxed text-sm sm:text-base"
          >
            Join thousands of Sri Lankan farmers and gardeners who have transformed their soil with
            Redrose Organics. Your healthiest harvest starts here.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#products"
                className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-bold text-brand-900 shadow-lg shadow-black/20 hover:bg-gold-300 transition-colors"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Talk to an Expert
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
