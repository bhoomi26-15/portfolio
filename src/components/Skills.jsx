import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Sparkles } from 'lucide-react'

const fallbackSkills = [
  'Python', 'Machine Learning', 'Deep Learning', 'Data Science',
  'React', 'JavaScript', 'HTML & CSS', 'SQL',
  'TensorFlow', 'Git & GitHub', 'Problem Solving', 'Communication',
]

export default function Skills() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchSkills() {
      if (!supabase) {
        setSkills(fallbackSkills.map((s, i) => ({ id: i, skill_name: s })))
        setLoading(false)
        return
      }
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
        
        const { data, error } = await supabase
          .from('skills')
          .select('*')
        
        clearTimeout(timeoutId)
        
        if (error) throw error
        if (data && data.length > 0) {
          setSkills(data)
        } else {
          setSkills(fallbackSkills.map((s, i) => ({ id: i, skill_name: s })))
        }
      } catch {
        setSkills(fallbackSkills.map((s, i) => ({ id: i, skill_name: s })))
      } finally {
        setLoading(false)
      }
    }
    fetchSkills()
  }, [])

  if (loading) {
    return (
      <section id="skills" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-48 mx-auto"></div>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-10 w-28 bg-gray-200 rounded-full"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            My <span className="text-yellow-500">Skills</span>
          </h2>
          <div className="mt-3 w-16 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 max-w-md mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skills Grid */}
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="group flex items-center gap-2 px-5 py-2.5 bg-gray-50 border border-gray-200 rounded-full hover:bg-yellow-400 hover:border-yellow-400 hover:text-gray-900 transition-all duration-200 cursor-default"
            >
              <Sparkles size={14} className="text-yellow-500 group-hover:text-gray-900 transition-colors" />
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                {skill.skill_name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
