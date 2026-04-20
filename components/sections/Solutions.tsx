'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

interface SolutionCard {
  id: string;
  emoji: string;
  title: string;
  description: string;
  longDesc: string;
  cta: string;
  href: string;
  gradientFrom: string;
  gradientTo: string;
  accentColor: string;
}

const solutions: SolutionCard[] = [
  {
    id: 'home-gardening',
    emoji: '🪴',
    title: 'Home Gardening',
    description: 'Rich soil nutrients for vibrant home gardens.',
    longDesc:
      'Transform your home garden with our premium worm castings. Perfect for potted plants, raised beds, and vegetable patches. Safe for children and pets.',
    cta: 'Shop Now',
    href: '#products',
    gradientFrom: '#1a4a1a',
    gradientTo: '#0d2b0d',
    accentColor: '#5cb85c',
  },
  {
    id: 'commercial-farming',
    emoji: '🌾',
    title: 'Commercial Farming',
    description: 'Sustainable solutions for large-scale organic growth.',
    longDesc:
      'Scale your farm\'s productivity while staying fully organic. Our bulk vermicompost packs deliver consistent quality and measurable yield improvements.',
    cta: 'Learn More',
    href: '#process',
    gradientFrom: '#1e5c1e',
    gradientTo: '#1a4a1a',
    accentColor: '#3a9e3a',
  },
  {
    id: 'vermicomposting',
    emoji: '🪱',
    title: 'Vermicomposting',
    description: 'Our key ingredient for soil health.',
    longDesc:
      'Start your own vermicomposting journey with our starter kits and expert guidance. Turn kitchen waste into black gold for your garden.',
    cta: 'Get Started',
    href: '#products',
    gradientFrom: '#0d2b0d',
    gradientTo: '#061806',
    accentColor: '#d4a017',
  },
];

export default function Solutions() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="solutions"
      ref={ref}
      className="relative bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 xl:px-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-12 sm:mb-16"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-brand-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              What We Offer
            </span>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-playfair text-3xl font-bold text-brand-900 sm:text-4xl lg:text-5xl max-w-2xl leading-tight"
          >
            Organic Care for Every{' '}
            <em className="not-italic text-brand-600">Growing Need</em>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {solutions.map((card, index) => (
            <motion.div
              key={card.id}
              variants={fadeInUp}
              custom={index}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="group relative min-h-[420px] overflow-hidden rounded-2xl cursor-pointer"
              style={{ background: `linear-gradient(145deg, ${card.gradientFrom}, ${card.gradientTo})` }}
            >
              <div className="absolute inset-0 dot-grid-overlay opacity-50" />

              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse 60% 60% at 30% 70%, ${card.accentColor}20, transparent)`,
                }}
              />

              <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-8">
                <div>
                  <div className="mb-6 inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm p-3 text-3xl">
                    {card.emoji}
                  </div>

                  <h3 className="mb-3 font-playfair text-2xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mb-3 text-sm font-medium text-white/90 leading-relaxed">
                    {card.description}
                  </p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {card.longDesc}
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/25 transition-all group-hover:gap-3"
                  >
                    {card.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
