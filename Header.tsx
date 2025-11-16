'use client'

import Link from 'next/link'
import ThemeToggle from '@/components/shared/ThemeToggle'

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" className="text-xl font-bold text-gray-900 dark:text-white">Autovant.ai</Link>
          <nav className="hidden md:flex items-center space-x-4 text-gray-600 dark:text-gray-300">
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/book-demo">Book Demo</Link>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <Link href="/book-demo" className="hidden sm:inline-block bg-primary text-white px-4 py-2 rounded-md">Book a Demo</Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
