import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { ExternalLink, FolderOpen } from 'lucide-react'

const fallbackProjects = [
  {
    id: 1,
    project_title: 'AI Chatbot',
    description:
      'A conversational AI chatbot built using Python and NLP techniques. It can understand and respond to user queries in a natural way.',
    image_url: null,
  },
  {
    id: 2,
    project_title: 'Student Management System',
    description:
      'A web-based application for managing student records, attendance, and grades. Built with React and Supabase.',
    image_url: null,
  },
  {
    id: 3,
    project_title: 'Weather Prediction Model',
    description:
      'A machine learning model that predicts weather patterns using historical data and advanced regression techniques.',
    image_url: null,
  },
]

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      if (!supabase) {
        setProjects(fallbackProjects)
        setLoading(false)
        return
      }
      try {
        // Add timeout to prevent hanging
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
        
        const { data, error } = await supabase
          .from('projects')
          .select('*')
        
        clearTimeout(timeoutId)
        
        if (error) throw error
        if (data && data.length > 0) {
          setProjects(data)
        } else {
          setProjects(fallbackProjects)
        }
      } catch {
        setProjects(fallbackProjects)
      } finally {
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-48 mx-auto"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            My <span className="text-yellow-500">Projects</span>
          </h2>
          <div className="mt-3 w-16 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 max-w-md mx-auto">
            Here are some of the projects I have worked on
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-44 bg-gradient-to-br from-yellow-400/20 to-gray-100 flex items-center justify-center overflow-hidden">
                {project.image_url ? (
                  <img
                    src={project.image_url}
                    alt={project.project_title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FolderOpen size={48} className="text-yellow-500/60" />
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-yellow-600 transition-colors">
                  {project.project_title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-yellow-600 text-sm font-medium">
                  <ExternalLink size={14} />
                  <span>View Details</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
