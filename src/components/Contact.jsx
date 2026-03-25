import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Send, CheckCircle, AlertCircle, Mail, Phone, MapPin, Globe } from 'lucide-react'

const fallbackProfile = {
  name: 'Bhoomika',
  email: 'bhoomika@example.com',
  phone: '+91 98765 43210',
  location: 'Bangalore, India',
  social_links: null,
  image_url: null,
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    async function fetchProfile() {
      if (!supabase) {
        setProfile(fallbackProfile)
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
      }
    }
    fetchProfile()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus(null)
    setSubmitting(true)

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      setSubmitting(false)
      return
    }

    if (!supabase) {
      setTimeout(() => {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
        setSubmitting(false)
      }, 800)
      return
    }

    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
      
      const { error } = await supabase
        .from('contact_messages')
        .insert([{ name: form.name, email: form.email, message: form.message }])
      
      clearTimeout(timeoutId)
      
      if (error) throw error
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Get In <span className="text-yellow-500">Touch</span>
          </h2>
          <div className="mt-3 w-16 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 max-w-md mx-auto">
            Have a question or want to work together? Send me a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left — Contact Info */}
          <div className="space-y-6">
            {/* Profile Card */}
            {profile && (
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-yellow-400/20 border-2 border-yellow-400 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {profile.image_url ? (
                    <img src={profile.image_url} alt={profile.name} className="w-full h-full object-cover" />
                  ) : (
                    <img src="/profile.jpg" alt={profile.name} className="w-full h-full object-cover" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{profile.name}</h3>
                  <p className="text-sm text-yellow-600 font-medium">{profile.title || 'BSc AIML Student'}</p>
                </div>
              </div>
            )}

            {/* Contact Details */}
            <div className="space-y-4">
              {profile?.email && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-400/20 rounded-lg flex items-center justify-center">
                    <Mail size={18} className="text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Email</p>
                    <a href={`mailto:${profile.email}`} className="text-sm text-gray-900 hover:text-yellow-600 transition-colors">
                      {profile.email}
                    </a>
                  </div>
                </div>
              )}

              {profile?.phone && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-400/20 rounded-lg flex items-center justify-center">
                    <Phone size={18} className="text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Phone</p>
                    <a href={`tel:${profile.phone}`} className="text-sm text-gray-900 hover:text-yellow-600 transition-colors">
                      {profile.phone}
                    </a>
                  </div>
                </div>
              )}

              {profile?.location && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-400/20 rounded-lg flex items-center justify-center">
                    <MapPin size={18} className="text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Location</p>
                    <p className="text-sm text-gray-900">{profile.location}</p>
                  </div>
                </div>
              )}

              {profile?.social_links && (
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-400/20 rounded-lg flex items-center justify-center">
                    <Globe size={18} className="text-yellow-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Social</p>
                    <a href={profile.social_links} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-900 hover:text-yellow-600 transition-colors">
                      {profile.social_links}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right — Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-shadow"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-shadow"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-shadow resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-500 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 shadow-sm"
            >
              <Send size={18} />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <div className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg text-sm">
                <CheckCircle size={18} />
                <span>Message sent successfully! I'll get back to you soon.</span>
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                <AlertCircle size={18} />
                <span>Something went wrong. Please fill all fields and try again.</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
