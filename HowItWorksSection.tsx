'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    title: 'Discover',
    description: 'We analyze your business needs and identify opportunities for AI automation.',
    icon: '🔍'
  },
  {
    title: 'Build',
    description: 'Our experts develop and train AI agents tailored to your requirements.',
    icon: '⚙️'
  },
  {
    title: 'Deploy',
    description: 'Seamlessly integrate AI agents into your existing workflow and systems.',
    icon: '🚀'
  }
];

const lineVariants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: { duration: 1.5, ease: 'easeInOut' }
  }
};

export default function HowItWorksSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A simple three-step process to transform your business with AI
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200">
            <motion.svg
              className="w-full h-full"
              viewBox="0 0 1000 2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.path
                d="M0 1 L1000 1"
                stroke="url(#gradient)"
                strokeWidth="2"
                fill="none"
                variants={lineVariants}
              />
              <defs>
                <linearGradient id="gradient">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#3730A3" />
                </linearGradient>
              </defs>
            </motion.svg>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center text-3xl shadow-lg">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}