'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: 'Autovant.ai doubled our qualified leads in 60 days.',
    author: 'Samantha Lee, Head of Growth'
  },
  {
    quote: 'Support resolution times dropped by 70% after deployment.',
    author: 'Carlos Mendes, Customer Success'
  },
  {
    quote: 'Our HR pipeline automated screening saved 100+ hours/month.',
    author: 'Priya Narayan, HR Director'
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Trusted by teams worldwide</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-3">Hear from customers using Autovant.ai</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md"
            >
              <p className="text-gray-800 dark:text-gray-100 mb-4">“{t.quote}”</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">— {t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
