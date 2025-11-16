'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CTABanner() {
  return (
    <section className="bg-gradient-to-r from-primary to-accent py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-4"
      >
        <div className="flex flex-col md:flex-row items-center justify-between text-white">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold">
              Ready to Transform Your Business?
            </h2>
            <p className="text-white/80 mt-2">
              Book a demo and see our AI agents in action.
            </p>
          </div>
          <Link
            href="/book-demo"
            className="bg-white text-primary hover:bg-opacity-90 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Book a Demo
          </Link>
        </div>
      </motion.div>
    </section>
  );
}