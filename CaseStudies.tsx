'use client'

import { motion } from 'framer-motion'

const cases = [
  {
    title: 'Enterprise CRM Integration',
    summary: 'Connected AI Sales agents to the CRM, enabling automated lead enrichment and 3× faster qualification.',
  },
  {
    title: 'Omnichannel Support Rollout',
    summary: 'Deployed support agents across chat and email — reduced average response time by 70%.',
  },
  {
    title: 'Automated Hiring Pipeline',
    summary: 'Streamlined candidate screening and scheduling to scale hiring operations.',
  }
]

export default function CaseStudies() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Case Studies</h2>
          <p className="text-gray-600 mt-3">Real results from real customers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-800 shadow-md"
            >
              <h3 className="text-xl font-semibold mb-3">{c.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{c.summary}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
