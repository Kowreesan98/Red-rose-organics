'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const steps = [
  {
    number: '01',
    emoji: '♻️',
    title: 'Source Organic Waste',
    description:
      'We collect organic matter from farms, households, and food processors. Only high-quality, pesticide-free inputs are accepted.',
  },
  {
    number: '02',
    emoji: '🪱',
    title: 'Vermicompost Processing',
    description:
      'Thousands of red wiggler worms work around the clock to convert organic waste into nutrient-dense vermicast over 60+ days.',
  },
  {
    number: '03',
    emoji: '🔬',
    title: 'Quality Testing & Certification',
    description:
      'Every batch is lab-tested for nutrient content, pH balance, and pathogen-free status before receiving our organic certification.',
  },
  {
    number: '04',
    emoji: '📦',
    title: 'Eco-Packaged Delivery',
    description:
      'Packed in 100% biodegradable bags and shipped island-wide. Your plants get the best — and so does the planet.',
  },
];

export default function OurProcess() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="process"
      ref={ref}
      className="relative bg-brand-900 py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 dot-grid-overlay" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(45,122,45,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 xl:px-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-14 text-center"
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gold-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              How It Works
            </span>
            <div className="h-px w-8 bg-gold-400" />
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="font-playfair text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
          >
            From Worm to{' '}
            <em className="not-italic text-gold-400">Your Garden</em>
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-4 text-white/60 max-w-xl mx-auto text-sm sm:text-base">
            A rigorous 4-step process ensures every product delivers exceptional quality to your plants.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative"
        >
          <div className="absolute top-16 left-0 right-0 hidden md:block">
            <div className="mx-auto flex max-w-4xl items-center">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex-1 mx-8">
                  <div
                    className="h-px border-t-2 border-dashed border-brand-600/50"
                    style={{ marginTop: '0px' }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:gap-4 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={fadeInUp}
                custom={index}
                className="flex flex-1 flex-col items-center text-center"
              >
                <div className="relative mb-6 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 border-brand-500/50 bg-brand-800/80 backdrop-blur-sm shadow-lg shadow-brand-900/50">
                  <span className="font-playfair text-lg font-bold text-gold-400">
                    {step.number}
                  </span>
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 border border-brand-500/30 text-lg">
                    {step.emoji}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm w-full hover:bg-white/8 transition-colors">
                  <h3 className="mb-3 font-playfair text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
