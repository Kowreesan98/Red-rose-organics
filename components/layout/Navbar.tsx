'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, Leaf } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/components/providers/CartProvider';
import { navbarVariants, buttonHover } from '@/lib/animations';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/#about' },
  { label: 'Products', href: '/#products' },
  { label: 'Our Process', href: '/#process' },
  { label: 'Blog', href: '/#blog' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <motion.header
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 z-50 w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled
          ? 'bg-brand-900/85 backdrop-blur-xl shadow-lg border-b border-white/10'
          : 'bg-gradient-to-b from-brand-900/95 to-brand-900/50 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-16 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'h-16' : 'h-24'
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white font-playfair font-bold text-lg shadow-md group-hover:bg-rose-400 transition-colors">
            R
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-playfair text-base font-bold text-white tracking-wide">
              Redrose{' '}
              <span className="text-gold-400">Organics</span>
            </span>
            <span className="text-[10px] text-brand-300 tracking-widest uppercase">
              Sri Lanka
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3.5 py-2 text-sm rounded-md hover:bg-white/10 transition-colors font-sans ${
                pathname === link.href
                  ? 'text-white bg-white/10'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/cart">
            <motion.div
              {...buttonHover}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 text-brand-900 text-[10px] font-bold leading-none"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          </Link>

          <motion.div {...buttonHover} className="hidden md:block">
            <Link
              href="/#products"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-brand-900 hover:bg-gold-300 transition-colors shadow-md"
            >
              <Leaf className="h-3.5 w-3.5" />
              Get Started
            </Link>
          </motion.div>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="flex md:hidden h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 transition-colors"
                aria-label="Open menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[280px] bg-brand-900 border-l border-white/10 p-0"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2.5 p-5 border-b border-white/10">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-white font-playfair font-bold">
                    R
                  </div>
                  <span className="font-playfair font-bold text-white">
                    Redrose <span className="text-gold-400">Organics</span>
                  </span>
                </div>

                <nav className="flex flex-col gap-1 p-4 flex-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-4 py-3 hover:bg-white/10 rounded-lg transition-colors font-sans text-sm ${
                        pathname === link.href
                          ? 'text-white bg-white/10'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                  <Link
                    href="/#products"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 py-3 text-sm font-semibold text-brand-900 hover:bg-gold-300 transition-colors"
                  >
                    <Leaf className="h-4 w-4" />
                    Get Started
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
