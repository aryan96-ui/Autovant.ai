'use client'

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 dark:text-gray-300">
        <p>© {new Date().getFullYear()} Autovant.ai — Built with ❤️</p>
      </div>
    </footer>
  )
}
