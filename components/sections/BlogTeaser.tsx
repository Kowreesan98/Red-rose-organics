'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Clock, User } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';

interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  authorInitials: string;
  readTime: string;
  gradientFrom: string;
  gradientTo: string;
  featured: boolean;
}

const posts: BlogPost[] = [
  {
    id: 'benefits-of-vermicompost',
    category: 'Soil Health',
    title: 'Why Vermicompost Is the Gold Standard for Organic Soil Amendment',
    excerpt:
      'Discover the science behind worm castings and why they outperform conventional compost in delivering bioavailable nutrients to your plants. A deep dive into the microbial ecosystem that makes vermicast so powerful.',
    author: 'Dr. Kamani Rajapaksa',
    authorInitials: 'KR',
    readTime: '8 min read',
    gradientFrom: '#0d2b0d',
    gradientTo: '#1e5c1e',
    featured: true,
  },
  {
    id: 'home-composting-guide',
    category: 'Getting Started',
    title: 'Start Your Home Vermicompost Bin in 7 Simple Steps',
    excerpt:
      'A beginner\'s guide to setting up your first worm bin at home and turning kitchen scraps into black gold.',
    author: 'Saman Wickrama',
    authorInitials: 'SW',
    readTime: '5 min read',
    gradientFrom: '#1a4a1a',
    gradientTo: '#2d7a2d',
    featured: false,
  },
  {
    id: 'organic-farming-sri-lanka',
    category: 'Farming',
    title: 'Sri Lanka\'s Organic Revolution: Farmers Leading the Way',
    excerpt:
      'How small-scale farmers across Sri Lanka are adopting organic inputs and seeing real results in their yields and soil health.',
    author: 'Pradeep Silva',
    authorInitials: 'PS',
    readTime: '6 min read',
    gradientFrom: '#1e5c1e',
    gradientTo: '#3a9e3a',
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  'Soil Health': 'bg-brand-100 text-brand-700',
  'Getting Started': 'bg-gold-100 text-gold-500',
  Farming: 'bg-blue-50 text-blue-600',
};

function FeaturedCard({ post }: { post: BlogPost }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
      <div
        className="relative h-56 lg:h-72 overflow-hidden"
        style={{ background: `linear-gradient(145deg, ${post.gradientFrom}, ${post.gradientTo})` }}
      >
        <div className="absolute inset-0 dot-grid-overlay opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-8xl opacity-30 select-none">🌱</span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryColors[post.category] || 'bg-white/20 text-white'}`}>
            {post.category}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-3 font-playfair text-xl font-bold text-brand-900 leading-snug group-hover:text-brand-700 transition-colors">
          {post.title}
        </h3>
        <p className="mb-5 flex-1 text-sm text-brand-700/70 leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
              {post.authorInitials}
            </div>
            <span className="text-xs text-brand-600 font-medium">{post.author}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-brand-500">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </div>
        </div>
      </div>
    </div>
  );
}

function SmallCard({ post }: { post: BlogPost }) {
  return (
    <div className="group flex overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
      <div
        className="relative w-28 flex-shrink-0 overflow-hidden"
        style={{ background: `linear-gradient(145deg, ${post.gradientFrom}, ${post.gradientTo})` }}
      >
        <div className="absolute inset-0 dot-grid-overlay opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl opacity-40 select-none">🌿</span>
        </div>
      </div>
      <div className="flex flex-col justify-between p-4 flex-1 min-w-0">
        <div>
          <span className={`mb-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${categoryColors[post.category] || 'bg-brand-100 text-brand-700'}`}>
            {post.category}
          </span>
          <h3 className="mb-1.5 font-playfair text-base font-bold text-brand-900 leading-snug group-hover:text-brand-700 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center gap-1 text-xs text-brand-500">
            <User className="h-3 w-3" />
            <span className="truncate">{post.author.split(' ')[0]}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-brand-500">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogTeaser() {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const featuredPost = posts.find((p) => p.featured)!;
  const smallPosts = posts.filter((p) => !p.featured);

  return (
    <section
      id="blog"
      ref={ref}
      className="relative bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 xl:px-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-brand-500" />
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                Knowledge Hub
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="font-playfair text-3xl font-bold text-brand-900 sm:text-4xl"
            >
              Learn, Grow &{' '}
              <em className="not-italic text-brand-600">Cultivate</em>
            </motion.h2>
          </div>
          <motion.div variants={fadeInUp}>
            <Link
              href="#blog"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50 transition-colors"
            >
              All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-2 h-full">
            <FeaturedCard post={featuredPost} />
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-col gap-5">
            {smallPosts.map((post) => (
              <SmallCard key={post.id} post={post} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
