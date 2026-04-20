'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, MapPin, ArrowRight, Leaf } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const exploreLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Our Process', href: '#process' },
  { label: 'Blog', href: '#blog' },
];

const productLinks = [
  { label: 'Premium Worm Castings', href: '#products' },
  { label: 'Organic Soil Conditioner', href: '#products' },
  { label: 'Garden Bloom Mix', href: '#products' },
  { label: 'Farm Vermicompost', href: '#products' },
  { label: 'Bulk Orders', href: '#contact' },
];

const paymentMethods = [
  { label: 'VISA' },
  { label: 'MASTERCARD' },
  { label: 'BANK TRANSFER' },
  { label: 'COD' },
];

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="bg-brand-900 pt-16 pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-white/10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white font-playfair font-bold text-lg">
                R
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-playfair text-base font-bold text-white">
                  Redrose <span className="text-gold-400">Organics</span>
                </span>
                <span className="text-[10px] text-brand-300 tracking-widest uppercase">
                  Sri Lanka
                </span>
              </div>
            </Link>

            <p className="mb-6 text-sm text-white/50 leading-relaxed max-w-xs">
              Premium vermicompost and organic soil inputs for home gardeners and commercial farmers
              across Sri Lanka.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 min-w-0 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white placeholder-white/40 outline-none focus:border-brand-400 focus:bg-white/15 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-500 text-white hover:bg-brand-400 transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/50">
              Explore
            </h4>
            <ul className="flex flex-col gap-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/50">
              Products
            </h4>
            <ul className="flex flex-col gap-2.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/50">
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:hello@redroseorganics.lk"
                  className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-brand-400 flex-shrink-0" />
                  hello@redroseorganics.lk
                </a>
              </li>
              <li>
                <a
                  href="tel:+94771234567"
                  className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-400 flex-shrink-0" />
                  +94 77 123 4567
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/94771234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-brand-400 flex-shrink-0" />
                  WhatsApp Us
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-sm text-white/60">
                  <MapPin className="h-4 w-4 text-brand-400 flex-shrink-0 mt-0.5" />
                  Kandy Road, Peradeniya, Sri Lanka
                </div>
              </li>
            </ul>

            <div className="mt-5 flex flex-col gap-1.5">
              <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-xs text-white/40 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Redrose Organics (Pvt) Ltd. All rights reserved.
          </p>

          <div className="flex items-center gap-2 flex-wrap justify-center">
            {paymentMethods.map((method) => (
              <span
                key={method.label}
                className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white/40"
              >
                {method.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
