import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Solutions from '@/components/sections/Solutions';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import OurProcess from '@/components/sections/OurProcess';
import Testimonials from '@/components/sections/Testimonials';
import BlogTeaser from '@/components/sections/BlogTeaser';
import CtaBand from '@/components/sections/CtaBand';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Solutions />
      <FeaturedProducts />
      <OurProcess />
      <Testimonials />
      <BlogTeaser />
      <CtaBand />
      <Footer />
    </main>
  );
}
