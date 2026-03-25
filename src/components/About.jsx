import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { User } from 'lucide-react'

const fallbackProfile = {
  name: 'Bhoomika',
  title: 'BSc AIML Student',
  about:
    'I am a passionate BSc AIML student with a keen interest in Artificial Intelligence and Machine Learning. I love solving complex problems, building innovative projects, and continuously learning new technologies. My goal is to contribute to the field of AI and create impactful solutions that make a difference.',
  email: 'bhoomika@example.com',
}

export default function About() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProfile() {
      if (!supabase) {
        setProfile(fallbackProfile)
        setLoading(false)
        return
      }
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
        
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .limit(1)
          .single()
        
        clearTimeout(timeoutId)
        
        if (error) throw error
        setProfile(data)
      } catch {
        setProfile(fallbackProfile)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [])

  if (loading) {
    return (
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-48 mx-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            About <span className="text-yellow-500">Me</span>
          </h2>
          <div className="mt-3 w-16 h-1 bg-yellow-400 mx-auto rounded-full"></div>
        </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row items-center gap-10 max-w-4xl mx-auto">
          {/* Icon */}
          <div className="flex-shrink-0">
            <div className="w-28 h-28 bg-yellow-400/20 rounded-2xl flex items-center justify-center">
              <User size={48} className="text-yellow-600" />
            </div>
          </div>

          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-gray-900">{profile.name}</h3>
            <p className="text-yellow-600 font-medium mt-1">{profile.title}</p>
            <p className="mt-4 text-gray-600 leading-relaxed">{profile.about}</p>
            {profile.email && (
              <p className="mt-4 text-sm text-gray-500">
                📧 {profile.email}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
