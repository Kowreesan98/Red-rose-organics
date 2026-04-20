'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, MessageCircle, Mail, CheckCircle2, Loader2, Instagram, Facebook, Youtube } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { fadeInUp, staggerContainer } from '@/lib/animations';

const contactSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    
    // Auto reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border ${
      hasError ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-brand-500'
    } px-4 py-3 text-sm focus:ring-2 outline-none transition-colors`;

  return (
    <main className="min-h-screen bg-gray-50/50">
      <Navbar />

      {/* Hero Band */}
      <section className="bg-brand-800 dot-grid-overlay pt-28 pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-4 text-sm">
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/40 mx-2">→</span>
            <span className="text-white">Contact Us</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            We&apos;d love to hear from you — questions, bulk orders, or farming advice.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-12">
            
            {/* Left Column — Contact Info */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-12 lg:mb-0"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* Card 1 - Location */}
                <motion.div variants={fadeInUp} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center mb-4">
                    <MapPin className="h-6 w-6 text-brand-600" />
                  </div>
                  <h3 className="font-bold text-brand-900 mb-2">Visit Us</h3>
                  <p className="text-sm text-gray-600 mb-1">Redrose Organics Farm, Colombo, Sri Lanka</p>
                  <p className="text-xs text-gray-400">Open Mon–Sat, 8am–5pm</p>
                </motion.div>

                {/* Card 2 - Phone */}
                <motion.div variants={fadeInUp} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center mb-4">
                    <Phone className="h-6 w-6 text-brand-600" />
                  </div>
                  <h3 className="font-bold text-brand-900 mb-2">Call Us</h3>
                  <p className="text-sm mb-1">
                    <a href="tel:+94712345678" className="text-brand-600 hover:underline font-medium">+94 71 234 5678</a>
                  </p>
                  <p className="text-xs text-gray-400">Mon–Sat, 8am–5pm</p>
                </motion.div>

                {/* Card 3 - WhatsApp */}
                <motion.div variants={fadeInUp} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4">
                    <MessageCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <h3 className="font-bold text-brand-900 mb-2">WhatsApp</h3>
                  <p className="text-sm mb-1">
                    <a href="https://wa.me/94712345678?text=Hi%20Redrose%20Organics" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-green-600 transition-colors">
                      +94 71 234 5678 — Chat with us
                    </a>
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
                    <span className="text-xs text-gray-400">Usually replies within 1 hour</span>
                  </div>
                </motion.div>

                {/* Card 4 - Email */}
                <motion.div variants={fadeInUp} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center mb-4">
                    <Mail className="h-6 w-6 text-brand-600" />
                  </div>
                  <h3 className="font-bold text-brand-900 mb-2">Email Us</h3>
                  <p className="text-sm mb-1 break-all">
                    <a href="mailto:hello@redroseorganics.lk" className="text-brand-600 hover:underline">hello@redroseorganics.lk</a>
                  </p>
                  <p className="text-xs text-gray-400">We reply within 24 hours</p>
                </motion.div>
              </div>

              {/* Social Icons */}
              <motion.div variants={fadeInUp} className="flex gap-4">
                <a href="https://instagram.com/redroseorganics" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="https://facebook.com/redroseorganics" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="https://youtube.com/@redroseorganics" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all">
                  <Youtube className="h-4 w-4" />
                </a>
              </motion.div>
            </motion.div>

            {/* Right Column — Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm"
            >
              <h2 className="font-playfair text-2xl font-bold text-brand-900 mb-6">Send us a message</h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                  <input {...register('fullName')} className={inputClass(!!errors.fullName)} placeholder="Jane Doe" />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                  <input {...register('email')} type="email" className={inputClass(!!errors.email)} placeholder="jane@example.com" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone <span className="text-gray-400 font-normal">(optional)</span></label>
                  <input {...register('phone')} className={inputClass(false)} placeholder="+94 7X XXX XXXX" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                  <select {...register('subject')} className={inputClass(!!errors.subject)} defaultValue="">
                    <option value="" disabled>Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="bulk">Bulk Order</option>
                    <option value="farming">Farming Advice</option>
                    <option value="complaint">Complaint</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea {...register('message')} rows={5} className={inputClass(!!errors.message)} placeholder="How can we help you?" />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-300 text-brand-900 font-semibold rounded-full px-6 py-4 mt-2 transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message →'
                  )}
                </button>
              </form>

              {/* Success Message */}
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex items-center gap-3 bg-green-50 rounded-xl p-4 border border-green-200 text-green-800"
                >
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <p className="text-sm font-medium">Message sent! We&apos;ll reply within 24 hours.</p>
                </motion.div>
              )}
            </motion.div>
            
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
