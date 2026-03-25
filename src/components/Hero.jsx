import { ArrowDown, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-white pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block px-4 py-1.5 bg-yellow-400/20 text-yellow-600 text-sm font-semibold rounded-full mb-4">
              Welcome to my Portfolio
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Hi, I'm{' '}
              <span className="text-yellow-500">Bhoomika</span>
            </h1>
            <p className="mt-3 text-lg sm:text-xl text-gray-600 font-medium">
              BSc AIML Student
            </p>
            <p className="mt-4 text-gray-500 max-w-md mx-auto md:mx-0 leading-relaxed">
              Passionate about Artificial Intelligence & Machine Learning. Building innovative solutions and exploring the world of technology.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 transition-colors duration-200 shadow-sm"
              >
                <ArrowDown size={18} />
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-lg hover:bg-gray-900 hover:text-white transition-colors duration-200"
              >
                <Mail size={18} />
                Contact Me
              </a>
            </div>
          </div>

          {/* Profile Image Placeholder */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-yellow-400/20 border-4 border-yellow-400 flex items-center justify-center overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Bhoomika"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative dot */}
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full"></div>
              <div className="absolute -top-2 -left-2 w-5 h-5 bg-gray-900 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
