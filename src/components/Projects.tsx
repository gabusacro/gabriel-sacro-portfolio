'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { theme } from '@/lib/theme'
import { data } from '@/lib/data'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openProjectModal = (projectId: number) => {
    setSelectedProjectId(projectId)
    setIsModalOpen(true)
  }

  const closeProjectModal = () => {
    setIsModalOpen(false)
    setSelectedProjectId(null)
  }

  return (
    <>
      <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden px-4 sm:px-6">
        {/* Enhanced Background with Forest Theme */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 30% 20%, ${theme.colors.cursorAI.deepPurple}08 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, ${theme.colors.cursorAI.brightGreen}08 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, ${theme.colors.cursorAI.warmOrange}06 0%, transparent 50%)
            `,
          }}
        />
        
        {/* Subtle animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-16 sm:top-24 md:top-32 left-8 sm:left-16 md:left-32 w-40 sm:w-60 md:w-80 h-40 sm:h-60 md:h-80 rounded-full blur-2xl sm:blur-3xl opacity-15"
            style={{ backgroundColor: theme.colors.cursorAI.magenta }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-16 sm:bottom-24 md:bottom-32 right-8 sm:right-16 md:right-32 w-32 sm:w-48 md:w-72 h-32 sm:h-48 md:h-72 rounded-full blur-2xl sm:blur-3xl opacity-15"
            style={{ backgroundColor: theme.colors.cursorAI.brightGreen }}
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.15, 0.1, 0.15],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Enhanced Header */}
          <motion.div
            className="text-center mb-12 sm:mb-16 md:mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 mx-auto mb-6 sm:mb-8"></div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Featured Projects
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto px-4">
              Explore my latest work and see how I bring ideas to life with modern design and development.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {data.projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                onClick={() => openProjectModal(project.id)}
              >
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                  {/* Project Image Section */}
                  <div className="relative h-40 sm:h-48 md:h-52 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden">
                    {/* Project Mockup */}
                    {project.id === 1 && (
                      <div className="w-full h-full p-3 sm:p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                          <div className="w-16 h-2 bg-white/30 rounded"></div>
                          <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="h-8 bg-white/20 rounded"></div>
                          <div className="h-8 bg-white/20 rounded"></div>
                          <div className="h-8 bg-white/20 rounded"></div>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="w-12 h-3 bg-white/30 rounded"></div>
                          <div className="w-20 h-6 bg-white/40 rounded"></div>
                        </div>
                      </div>
                    )}
                    {project.id === 2 && (
                      <div className="w-full h-full p-3 sm:p-4 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                          <div className="w-20 h-2 bg-white/30 rounded"></div>
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-4 bg-white/20 rounded"></div>
                          <div className="h-4 bg-white/20 rounded w-3/4"></div>
                          <div className="h-4 bg-white/20 rounded w-1/2"></div>
                        </div>
                        <div className="w-16 h-3 bg-white/30 rounded"></div>
                      </div>
                    )}
                    {project.id === 3 && (
                      <div className="w-full h-full p-3 sm:p-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                          <div className="w-16 h-2 bg-white/30 rounded"></div>
                          <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="h-12 bg-white/20 rounded"></div>
                          <div className="h-12 bg-white/20 rounded"></div>
                        </div>
                        <div className="w-24 h-4 bg-white/40 rounded"></div>
                      </div>
                    )}
                    {project.id === 4 && (
                      <div className="w-full h-full p-3 sm:p-4 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                          <div className="w-20 h-2 bg-white/30 rounded"></div>
                          <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-2"></div>
                          <div className="w-24 h-3 bg-white/30 rounded mx-auto"></div>
                        </div>
                        <div className="w-20 h-3 bg-white/30 rounded mx-auto"></div>
                      </div>
                    )}
                    {project.id === 5 && (
                      <div className="w-full h-full p-3 sm:p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                          <div className="w-16 h-2 bg-white/30 rounded"></div>
                          <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 bg-white/20 rounded"></div>
                          <div className="h-3 bg-white/20 rounded w-4/5"></div>
                          <div className="h-3 bg-white/20 rounded w-3/5"></div>
                        </div>
                        <div className="w-20 h-3 bg-white/30 rounded"></div>
                      </div>
                    )}
                    {project.id === 6 && (
                      <div className="w-full h-full p-3 sm:p-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex flex-col justify-between">
                        <div className="flex justify-between items-center">
                          <div className="w-16 h-2 bg-white/30 rounded"></div>
                          <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                        </div>
                        <div className="text-center">
                          <div className="w-12 h-12 bg-white/20 rounded-lg mx-auto mb-2"></div>
                          <div className="w-20 h-3 bg-white/30 rounded mx-auto"></div>
                        </div>
                        <div className="w-16 h-3 bg-white/30 rounded mx-auto"></div>
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-2 sm:top-3 md:top-4 right-2 sm:right-3 md:right-4">
                      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gradient-to-r from-purple-500/80 to-pink-500/80 backdrop-blur-sm text-white text-xs sm:text-sm font-medium rounded-full">
                        {project.category}
                      </span>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4 sm:p-6 w-full">
                        <div className="text-white text-center">
                          <span className="text-sm sm:text-base font-medium">Click to view details</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-4 sm:p-6 md:p-8">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-purple-300 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6 line-clamp-3">
                      {project.description}
                    </p>
                    
                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-700/50 border border-gray-600/50 text-gray-300 text-xs sm:text-sm rounded-lg hover:border-purple-500/50 transition-colors duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-700/50 border border-gray-600/50 text-gray-400 text-xs sm:text-sm rounded-lg">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Live Demo Button */}
                    <motion.a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm sm:text-base font-semibold rounded-xl text-center hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Projects Button */}
          <motion.div
            className="text-center mt-12 sm:mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-base sm:text-lg rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Projects
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={closeProjectModal}
        projectId={selectedProjectId}
      />
    </>
  )
}

