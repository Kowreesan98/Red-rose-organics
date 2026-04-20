'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronRight, Star, Users, Headphones as HeadphonesIcon, Award } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const leaves = [
  { id: 1, size: 80, top: '12%', left: '72%', duration: 9, yRange: 22, rotate: 15, opacity: 0.25 },
  { id: 2, size: 56, top: '55%', left: '85%', duration: 12, yRange: 16, rotate: -12, opacity: 0.2 },
  { id: 3, size: 100, top: '20%', left: '88%', duration: 7, yRange: 28, rotate: 20, opacity: 0.15 },
  { id: 4, size: 44, top: '75%', left: '65%', duration: 10, yRange: 14, rotate: -8, opacity: 0.22 },
  { id: 5, size: 68, top: '8%', left: '55%', duration: 8, yRange: 20, rotate: 10, opacity: 0.18 },
];

const trustStats = [
  { icon: Users, value: '2,400+', label: 'Farmers' },
  { icon: Star, value: '4.9★', label: 'Rating' },
  { icon: HeadphonesIcon, value: '24/7', label: 'Support' },
  { icon: Award, value: '12+', label: 'Years' },
];

function LeafSvg({ size, opacity }: { size: number; opacity: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ opacity }}>
      <path
        d="M50 5 C20 5, 5 30, 5 55 C5 78, 20 95, 50 95 C80 95, 95 78, 95 55 C95 30, 80 5, 50 5 Z"
        fill="url(#leafGrad)"
      />
      <path
        d="M50 10 L50 90"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M50 30 C35 25, 15 35, 12 55"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M50 50 C65 45, 80 50, 85 65"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3a9e3a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#1a4a1a" stopOpacity="0.9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex items-center bg-brand-900"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 60% 40%, #1e5c1e 0%, #0d2b0d 55%, #061406 100%)',
        }}
      />
      <div className="absolute inset-0 dot-grid-overlay" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 40% 50% at 75% 50%, rgba(58,158,58,0.12) 0%, transparent 70%)',
        }}
      />

      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute pointer-events-none"
          style={{ top: leaf.top, left: leaf.left }}
          animate={{
            y: [0, -leaf.yRange, 0],
            rotate: [0, leaf.rotate, -leaf.rotate / 2, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <LeafSvg size={leaf.size} opacity={leaf.opacity} />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-16 xl:px-24 pt-24 pb-16">
        <motion.div style={{ y: textY }} className="max-w-3xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6 sm:gap-8"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-2 w-fit">
              <span className="flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-800/60 px-4 py-1.5 text-sm font-medium text-brand-200 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
                </span>
                100% Certified Organic
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-playfair text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Cultivate a{' '}
              <em className="not-italic text-gold-400">Greener Tomorrow.</em>
              <br />
              Naturally.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="max-w-xl text-base text-white/70 leading-relaxed sm:text-lg"
            >
              Premium Vermicompost, Worm Castings & Organic Inputs for Every Gardener and Farmer.
              Sustainably sourced from the heart of Sri Lanka.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 sm:gap-4">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-brand-900 shadow-lg shadow-gold-500/20 hover:bg-gold-300 transition-colors"
                >
                  Shop Our Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="#solutions"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  Explore Solutions
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-2 flex flex-wrap items-center gap-6 sm:gap-10"
            >
              {trustStats.map((stat) => (
                <div key={stat.value} className="flex flex-col items-start gap-0.5">
                  <span className="font-playfair text-xl font-bold text-gold-400 sm:text-2xl">
                    {stat.value}
                  </span>
                  <span className="text-xs text-white/50 uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-900 to-transparent" />
    </section>
  );
}
