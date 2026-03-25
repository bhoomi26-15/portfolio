import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="text-lg font-bold">
            Bhoomika<span className="text-yellow-400">.</span>
          </a>

          {/* Copyright */}
          <p className="text-sm text-gray-400 flex items-center gap-1">
            Made with <Heart size={14} className="text-yellow-400 fill-yellow-400" /> by Bhoomika
            &nbsp;© {new Date().getFullYear()}
          </p>

          {/* Scroll to top */}
          <a
            href="#home"
            className="text-sm text-gray-400 hover:text-yellow-400 transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
