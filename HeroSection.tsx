'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const ParticleBackground = dynamic(() => import('@/components/shared/ParticleBackground'), {
  ssr: false,
});

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      
      <div className="container mx-auto px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Transform Your Business with AI Agents
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-700 max-w-3xl mx-auto">
            Custom-built AI agents for Sales, Support, and HR that understand your business and drive results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/book-demo" className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Book a Demo
            </Link>
            <Link href="/services" className="border-2 border-primary hover:border-secondary text-primary hover:text-secondary px-8 py-3 rounded-lg font-semibold transition-colors">
              Explore Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}