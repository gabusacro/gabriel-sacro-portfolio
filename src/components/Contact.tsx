'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ContactFormData } from '@/lib/supabaseClient'
import { theme } from '@/lib/theme'
import { supabase } from '@/lib/supabaseClient'

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
    company: '',
    projectType: '',
    budget: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('')

    try {
      // Save to Supabase
      const { error } = await supabase
        .from('contact_submissions')
        .insert([{
          name: formData.name,
          email: formData.email,
          company: formData.company || null,
          project_type: formData.projectType || null,
          budget: formData.budget || null,
          message: formData.message,
          status: 'new'
        }])

      if (error) {
        console.error('Error saving to Supabase:', error)
        setSubmitStatus('error')
        setErrorMessage('Failed to send message. Please try again.')
      } else {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          company: '',
          projectType: '',
          budget: '',
          message: ''
        })
        setSuccessMessage('Thank you! Your message has been sent successfully.')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
      setErrorMessage('An unexpected error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Enhanced Background with Forest Theme */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, ${theme.colors.cursorAI.deepPurple}10 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, ${theme.colors.cursorAI.brightGreen}10 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, ${theme.colors.cursorAI.warmOrange}08 0%, transparent 50%)
          `,
        }}
      />
      
      {/* Subtle animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: theme.colors.cursorAI.magenta }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: theme.colors.cursorAI.brightGreen }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.2, 0.1, 0.2],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-block mb-6"
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div 
              className="w-20 h-1 rounded-full mx-auto"
              style={{ background: `linear-gradient(90deg, ${theme.colors.cursorAI.magenta}, ${theme.colors.cursorAI.brightGreen})` }}
            />
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            Let&apos;s Work Together
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Ready to bring your ideas to life? I&apos;m here to help you create something amazing. 
            Let&apos;s discuss your project and make it happen.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Enhanced Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-8">
              Get In Touch
            </h3>
            
            <div className="space-y-8">
              {/* Enhanced Email */}
              <motion.div 
                className="group"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center space-x-5 p-6 rounded-2xl border border-gray-800/50 bg-gradient-to-r from-gray-900/50 to-gray-800/30 backdrop-blur-sm hover:border-gray-700/70 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                    <span className="text-2xl">📧</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">Email</p>
                    <p className="text-blue-300 font-medium">hello@gabrielsacro.dev</p>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Location */}
              <motion.div 
                className="group"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center space-x-5 p-6 rounded-2xl border border-gray-800/50 bg-gradient-to-r from-gray-900/50 to-gray-800/30 backdrop-blur-sm hover:border-gray-700/70 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/25 transition-all duration-300">
                    <span className="text-2xl">🌍</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">Location</p>
                    <p className="text-emerald-300 font-medium">Available Worldwide</p>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Response Time */}
              <motion.div 
                className="group"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center space-x-5 p-6 rounded-2xl border border-gray-800/50 bg-gradient-to-r from-gray-900/50 to-gray-800/30 backdrop-blur-sm hover:border-gray-700/70 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300">
                    <span className="text-2xl">⏰</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">Response Time</p>
                    <p className="text-purple-300 font-medium">Within 24 hours</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Enhanced Why Choose Me */}
            <motion.div 
              className="mt-12 p-8 rounded-2xl border border-gray-700/50 backdrop-blur-sm"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.cursorAI.deepPurple}20, ${theme.colors.cursorAI.brightGreen}20)`,
                borderColor: `${theme.colors.cursorAI.magenta}30`
              }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-xl font-bold text-white mb-6 flex items-center">
                <span 
                  className="w-2 h-2 rounded-full mr-3"
                  style={{ backgroundColor: theme.colors.cursorAI.brightGreen }}
                />
                Why Choose Me?
              </h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center group">
                  <span 
                    className="w-2 h-2 rounded-full mr-4 transition-all duration-300 group-hover:scale-125"
                    style={{ backgroundColor: theme.colors.cursorAI.brightGreen }}
                  />
                  <span className="group-hover:text-white transition-colors duration-300">Fast turnaround times</span>
                </li>
                <li className="flex items-center group">
                  <span 
                    className="w-2 h-2 rounded-full mr-4 transition-all duration-300 group-hover:scale-125"
                    style={{ backgroundColor: theme.colors.cursorAI.brightGreen }}
                  />
                  <span className="group-hover:text-white transition-colors duration-300">Clear communication</span>
                </li>
                <li className="flex items-center group">
                  <span 
                    className="w-2 h-2 rounded-full mr-4 transition-all duration-300 group-hover:scale-125"
                    style={{ backgroundColor: theme.colors.cursorAI.brightGreen }}
                  />
                  <span className="group-hover:text-white transition-colors duration-300">Ongoing support</span>
                </li>
                <li className="flex items-center group">
                  <span 
                    className="w-2 h-2 rounded-full mr-4 transition-all duration-300 group-hover:scale-125"
                    style={{ backgroundColor: theme.colors.cursorAI.brightGreen }}
                  />
                  <span className="group-hover:text-white transition-colors duration-300">Quality guaranteed</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Enhanced Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Form Background with Enhanced Styling */}
            <div 
              className="absolute inset-0 rounded-3xl blur-xl opacity-20"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.cursorAI.magenta}, ${theme.colors.cursorAI.brightGreen})`
              }}
            />
            
            <div 
              className="relative p-10 rounded-3xl border border-gray-700/50 backdrop-blur-sm"
              style={{
                background: `linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 58, 138, 0.1))`,
                borderColor: `${theme.colors.cursorAI.magenta}30`
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Enhanced Name & Email */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label htmlFor="name" className="block text-white font-semibold mb-3 text-lg">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-600/70"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="email" className="block text-white font-semibold mb-3 text-lg">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-600/70"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Enhanced Company & Project Type */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <label htmlFor="company" className="block text-gray-300 font-semibold mb-3 text-lg">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-600/70"
                      placeholder="Your company (optional)"
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="projectType" className="block text-gray-300 font-semibold mb-3 text-lg">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full px-5 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-600/70 cursor-pointer"
                    >
                      <option value="">Select project type</option>
                      <option value="ui-ux-design">UI/UX Design</option>
                      <option value="frontend-development">Frontend Development</option>
                      <option value="landing-page">Landing Page</option>
                      <option value="full-stack">Full Stack Application</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Enhanced Budget */}
                <div className="group">
                  <label htmlFor="budget" className="block text-gray-300 font-semibold mb-3 text-lg">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-600/70 cursor-pointer"
                  >
                    <option value="">Select budget range</option>
                    <option value="under-5k">Under $5,000</option>
                    <option value="5k-10k">$5,000 - $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="over-50k">Over $50,000</option>
                    <option value="discuss">Let&apos;s discuss</option>
                  </select>
                </div>

                {/* Enhanced Message */}
                <div className="group">
                  <label htmlFor="message" className="block text-white font-semibold mb-3 text-lg">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-5 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300 backdrop-blur-sm group-hover:border-gray-600/70 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {/* Enhanced Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-5 font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 relative overflow-hidden group"
                  style={{
                    background: `linear-gradient(135deg, ${theme.colors.cursorAI.magenta}, ${theme.colors.cursorAI.brightGreen})`
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 text-white">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${theme.colors.cursorAI.brightGreen}, ${theme.colors.cursorAI.magenta})`
                    }}
                  />
                </motion.button>

                {/* Enhanced Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="p-6 bg-emerald-600/20 border border-emerald-500/40 rounded-xl text-emerald-400 text-center backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-2xl">✅</span>
                      <span className="font-semibold">Success!</span>
                    </div>
                    Message sent successfully! I&apos;ll get back to you within 24 hours.
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="p-6 bg-red-600/20 border border-red-500/40 rounded-xl text-red-400 text-center backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-2xl">❌</span>
                      <span className="font-semibold">Oops!</span>
                    </div>
                    Something went wrong. Please try again or email me directly.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
