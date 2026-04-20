'use client';

import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  quote: string;
  role: string;
  initials: string;
  avatarBg: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Kumara Perera',
    location: 'Kandy, Central Province',
    rating: 5,
    quote:
      'The worm castings transformed my vegetable garden completely. My tomatoes and peppers have never been this productive. Truly organic and effective!',
    role: 'Home Gardener',
    initials: 'KP',
    avatarBg: '#1e5c1e',
  },
  {
    id: 2,
    name: 'Nalini Wickramasinghe',
    location: 'Colombo 07',
    rating: 5,
    quote:
      'I\'ve tried many soil conditioners, but Redrose Organics stands apart. My balcony garden is thriving and the kids love learning about composting.',
    role: 'Urban Farmer',
    initials: 'NW',
    avatarBg: '#2d7a2d',
  },
  {
    id: 3,
    name: 'Ranjith Dissanayake',
    location: 'Kurunegala, NWP',
    rating: 5,
    quote:
      'As a paddy farmer, I was skeptical about organic inputs. After using the Farm Vermicompost Pack, my yield increased by 30%. Outstanding product!',
    role: 'Paddy Farmer',
    initials: 'RD',
    avatarBg: '#0d2b0d',
  },
  {
    id: 4,
    name: 'Amara Seneviratne',
    location: 'Galle, Southern Province',
    rating: 5,
    quote:
      'Delivery was fast and the product quality is exceptional. The team was very helpful in advising the right product for my coconut plantation.',
    role: 'Coconut Planter',
    initials: 'AS',
    avatarBg: '#1a4a1a',
  },
  {
    id: 5,
    name: 'Priya Fernando',
    location: 'Negombo, Western Province',
    rating: 5,
    quote:
      'I started with the Garden Bloom Mix and saw blooms within 3 weeks that I\'ve never seen before. Will definitely order again. Highly recommended!',
    role: 'Flower Enthusiast',
    initials: 'PF',
    avatarBg: '#3a9e3a',
  },
  {
    id: 6,
    name: 'Sunil Bandara',
    location: 'Matale, Central Province',
    rating: 5,
    quote:
      'Running an organic tea estate, quality inputs are crucial. Redrose\'s bulk vermicompost has become essential to our soil management program.',
    role: 'Tea Estate Manager',
    initials: 'SB',
    avatarBg: '#1e5c1e',
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="mx-3 w-[320px] flex-shrink-0 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
        ))}
      </div>
      <p className="mb-5 text-sm text-brand-800/80 leading-relaxed italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-white text-sm font-bold font-playfair"
          style={{ background: testimonial.avatarBg }}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-brand-900">{testimonial.name}</p>
          <p className="text-xs text-brand-500">
            {testimonial.role} · {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const doubled = [...testimonials, ...testimonials];

  return (
    <section
      ref={ref}
      className="relative bg-cream py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 xl:px-24 mb-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-brand-500" />
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Testimonials
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-3xl font-bold text-brand-900 sm:text-4xl"
            >
              Trusted by{' '}
              <em className="not-italic text-brand-600">Farmers Across Sri Lanka</em>
            </motion.h2>
          </div>
          <motion.div variants={fadeInUp}>
            <div className="flex items-center gap-2 rounded-2xl border border-brand-200 bg-white px-5 py-3 shadow-sm">
              <div className="flex -space-x-1.5">
                {['KP', 'NW', 'RD'].map((init, i) => (
                  <div
                    key={i}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white"
                    style={{ background: testimonials[i].avatarBg }}
                  >
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-brand-900">2,400+ Happy Farmers</p>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-2.5 w-2.5 fill-gold-400 text-gold-400" />
                  ))}
                  <span className="text-xs text-brand-500 ml-1">4.9 / 5.0</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div
        className="relative"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        }}
      >
        <div className="marquee-track">
          {doubled.map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.id}-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
