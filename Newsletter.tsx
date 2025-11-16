'use client'

import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Placeholder: hook into mailing list API
    setSubmitted(true)
  }

  return (
    <section className="py-16 bg-gradient-to-r from-gray-100 to-white dark:from-gray-900 dark:to-gray-900">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Stay in the loop</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">Get product updates, demos, and early access to new agent features.</p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="email"
              required
              placeholder="Your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-auto px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
            <button className="bg-primary text-white px-6 py-3 rounded-lg">Subscribe</button>
          </form>
        ) : (
          <p className="text-green-600 dark:text-green-400">Thanks — you'll hear from us soon.</p>
        )}
      </div>
    </section>
  )
}
