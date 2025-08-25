'use client'

import { motion } from 'framer-motion'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A modern, responsive e-commerce solution with advanced filtering, cart management, and payment integration.",
      image: "/api/placeholder/400/300",
      technologies: ["Next.js", "TypeScript", "TailwindCSS", "Stripe"],
      demoLink: "#",
      githubLink: "#",
      category: "Full-Stack"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Intuitive task management with drag-and-drop functionality, real-time updates, and team collaboration features.",
      image: "/api/placeholder/400/300",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
      demoLink: "#",
      githubLink: "#",
      category: "Full-Stack"
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A stunning portfolio website showcasing creative work with smooth animations and modern design principles.",
      image: "/api/placeholder/400/300",
      technologies: ["Next.js", "Framer Motion", "TailwindCSS"],
      demoLink: "#",
      githubLink: "#",
      category: "Frontend"
    },
    {
      id: 4,
      title: "Weather Dashboard",
      description: "Beautiful weather application with location-based forecasts, interactive charts, and real-time data updates.",
      image: "/api/placeholder/400/300",
      technologies: ["React", "Chart.js", "Weather API", "Geolocation"],
      demoLink: "#",
      githubLink: "#",
      category: "Frontend"
    },
    {
      id: 5,
      title: "Social Media Dashboard",
      description: "Comprehensive analytics dashboard for social media management with data visualization and reporting tools.",
      image: "/api/placeholder/400/300",
      technologies: ["Vue.js", "D3.js", "Node.js", "PostgreSQL"],
      demoLink: "#",
      githubLink: "#",
      category: "Full-Stack"
    },
    {
      id: 6,
      title: "Mobile App Design",
      description: "Complete UI/UX design for a fitness tracking mobile application with user research and prototyping.",
      image: "/api/placeholder/400/300",
      technologies: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      demoLink: "#",
      githubLink: "#",
      category: "UI/UX"
    }
  ]

  return (
    <section id="projects" className="py-20 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Here are some of my recent projects that showcase my skills in design, development, and problem-solving.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-neutral-800 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 group"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-purple-600/20 to-teal-600/20 flex items-center justify-center">
                <div className="text-6xl text-gray-400">📱</div>
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-teal-500 text-white text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-neutral-700 text-gray-300 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.demoLink}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-center rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-300"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubLink}
                    className="flex-1 px-4 py-2 border border-teal-500 text-teal-400 text-center rounded-lg font-medium hover:bg-teal-500 hover:text-white transition-all duration-300"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold rounded-lg hover:from-teal-600 hover:to-teal-700 transition-all duration-300 transform hover:scale-105"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
