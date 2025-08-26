'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { theme } from '@/lib/theme'
import { data } from '@/lib/data'

interface ProjectModalProps {
  isOpen: boolean
  onClose: () => void
  projectId: number | null
}

export default function ProjectModal({ isOpen, onClose, projectId }: ProjectModalProps) {
  const project = projectId ? data.projects.find(p => p.id === projectId) : null
  const [openFeature, setOpenFeature] = useState<string | null>(null)
  const [openResult, setOpenResult] = useState<string | null>(null)
  const [openProcess, setOpenProcess] = useState<string | null>(null)

  if (!project) return null

  const toggleFeature = (feature: string) => {
    if (openFeature === feature) {
      setOpenFeature(null) // Close if same item clicked
    } else {
      setOpenFeature(feature) // Open new item, automatically closes previous
    }
  }

  const toggleResult = (result: string) => {
    if (openResult === result) {
      setOpenResult(null) // Close if same item clicked
    } else {
      setOpenResult(result) // Open new item, automatically closes previous
    }
  }

  const toggleProcess = (process: string) => {
    if (openProcess === process) {
      setOpenProcess(null) // Close if same item clicked
    } else {
      setOpenProcess(process) // Open new item, automatically closes previous
    }
  }

  // Enhanced project features with detailed descriptions
  const getProjectFeatures = (category: string) => {
    switch (category) {
      case 'Full-Stack':
        return [
          {
            title: 'Responsive Design',
            description: 'Mobile-first approach with adaptive layouts that work seamlessly across all devices. Includes touch-friendly interactions, optimized navigation, and fluid typography scaling.',
            details: [
              'Mobile-first responsive design',
              'Tablet and desktop optimization',
              'Touch-friendly interface elements',
              'Fluid grid system',
              'Cross-device compatibility testing'
            ]
          },
          {
            title: 'User Authentication',
            description: 'Secure user management system with JWT tokens, role-based access control, and social login integration. Includes password recovery and account verification.',
            details: [
              'JWT token authentication',
              'Role-based access control',
              'Social login (Google, Facebook)',
              'Password recovery system',
              'Email verification',
              'Session management'
            ]
          },
          {
            title: 'Database Integration',
            description: 'Optimized database architecture with efficient queries, indexing, and data relationships. Includes backup systems and data validation.',
            details: [
              'Relational database design',
              'Query optimization',
              'Data indexing strategies',
              'Backup and recovery',
              'Data validation rules',
              'Connection pooling'
            ]
          },
          {
            title: 'API Development',
            description: 'RESTful API with comprehensive endpoints, rate limiting, and documentation. Includes error handling and response caching.',
            details: [
              'RESTful API architecture',
              'Rate limiting implementation',
              'API documentation (Swagger)',
              'Error handling middleware',
              'Response caching',
              'Request validation'
            ]
          },
          {
            title: 'Performance Optimization',
            description: 'Advanced performance tuning with lazy loading, code splitting, and CDN integration. Includes monitoring and analytics.',
            details: [
              'Lazy loading implementation',
              'Code splitting strategies',
              'CDN integration',
              'Performance monitoring',
              'Bundle optimization',
              'Image optimization'
            ]
          },
          {
            title: 'Security Implementation',
            description: 'Enterprise-grade security with HTTPS, XSS protection, CSRF tokens, and input sanitization. Includes security audits and penetration testing.',
            details: [
              'HTTPS enforcement',
              'XSS protection',
              'CSRF token validation',
              'Input sanitization',
              'Security headers',
              'Regular security audits'
            ]
          }
        ]
      case 'Frontend':
        return [
          {
            title: 'Modern UI/UX Design',
            description: 'Contemporary design principles with accessibility in mind. Includes design systems, component libraries, and user experience optimization.',
            details: [
              'Material Design principles',
              'Accessibility compliance (WCAG)',
              'Design system implementation',
              'Component library',
              'User experience research',
              'Visual hierarchy optimization'
            ]
          },
          {
            title: 'Responsive Layout',
            description: 'Fluid layouts that adapt to any screen size. Includes breakpoint management and mobile-first development approach.',
            details: [
              'Mobile-first development',
              'Flexible grid systems',
              'Breakpoint management',
              'Touch-friendly interfaces',
              'Cross-browser compatibility',
              'Progressive enhancement'
            ]
          },
          {
            title: 'Interactive Components',
            description: 'Engaging user interface elements with smooth animations and micro-interactions. Includes state management and user feedback.',
            details: [
              'Smooth animations',
              'Micro-interactions',
              'State management',
              'User feedback systems',
              'Loading states',
              'Error handling'
            ]
          },
          {
            title: 'Performance Optimization',
            description: 'Fast loading times with optimized assets and efficient rendering. Includes lazy loading and code splitting.',
            details: [
              'Asset optimization',
              'Lazy loading',
              'Code splitting',
              'Bundle optimization',
              'Image compression',
              'Caching strategies'
            ]
          },
          {
            title: 'Cross-browser Compatibility',
            description: 'Consistent experience across all major browsers and devices. Includes fallbacks and progressive enhancement.',
            details: [
              'Browser testing suite',
              'Fallback implementations',
              'Progressive enhancement',
              'Vendor prefix handling',
              'Polyfill integration',
              'Cross-platform testing'
            ]
          },
          {
            title: 'Accessibility Features',
            description: 'WCAG compliant design with screen reader support and keyboard navigation. Includes ARIA labels and semantic HTML.',
            details: [
              'WCAG 2.1 AA compliance',
              'Screen reader support',
              'Keyboard navigation',
              'ARIA labels',
              'Semantic HTML',
              'Color contrast compliance'
            ]
          }
        ]
      case 'UI/UX':
        return [
          {
            title: 'User Research',
            description: 'Comprehensive user research including interviews, surveys, and behavioral analysis. Includes persona development and user journey mapping.',
            details: [
              'User interviews and surveys',
              'Behavioral analysis',
              'Persona development',
              'User journey mapping',
              'Competitive analysis',
              'Usability testing'
            ]
          },
          {
            title: 'Wireframing',
            description: 'Low and high-fidelity wireframes with user flow diagrams. Includes information architecture and content structure planning.',
            details: [
              'Low-fidelity wireframes',
              'High-fidelity wireframes',
              'User flow diagrams',
              'Information architecture',
              'Content structure planning',
              'Interaction patterns'
            ]
          },
          {
            title: 'Prototyping',
            description: 'Interactive prototypes with clickable elements and user flows. Includes rapid prototyping and iterative design.',
            details: [
              'Interactive prototypes',
              'Clickable elements',
              'User flow simulation',
              'Rapid prototyping',
              'Iterative design process',
              'User feedback integration'
            ]
          },
          {
            title: 'Design Systems',
            description: 'Comprehensive design system with component libraries and style guides. Includes design tokens and documentation.',
            details: [
              'Component library',
              'Style guide creation',
              'Design tokens',
              'Documentation',
              'Version control',
              'Design consistency'
            ]
          },
          {
            title: 'User Testing',
            description: 'Usability testing with real users and iterative improvements. Includes A/B testing and performance metrics.',
            details: [
              'Usability testing sessions',
              'A/B testing',
              'Performance metrics',
              'User feedback analysis',
              'Iterative improvements',
              'Success metrics tracking'
            ]
          },
          {
            title: 'Design Documentation',
            description: 'Comprehensive design documentation with specifications and guidelines. Includes handoff documentation for developers.',
            details: [
              'Design specifications',
              'Component guidelines',
              'Handoff documentation',
              'Asset organization',
              'Design principles',
              'Implementation notes'
            ]
          }
        ]
      default:
        return [
          {
            title: 'Custom Design',
            description: 'Tailored design solutions that meet specific business requirements and user needs.',
            details: ['Brand alignment', 'User-centered design', 'Custom illustrations', 'Unique visual identity']
          },
          {
            title: 'Responsive Layout',
            description: 'Adaptive layouts that work across all devices and screen sizes.',
            details: ['Mobile optimization', 'Flexible grids', 'Touch-friendly interface', 'Cross-device testing']
          },
          {
            title: 'Modern Technologies',
            description: 'Latest technologies and frameworks for optimal performance and user experience.',
            details: ['Latest frameworks', 'Performance optimization', 'Modern APIs', 'Future-proof architecture']
          },
          {
            title: 'Performance Focus',
            description: 'Optimized performance with fast loading times and smooth interactions.',
            details: ['Speed optimization', 'Efficient rendering', 'Asset optimization', 'Performance monitoring']
          },
          {
            title: 'User Experience',
            description: 'Intuitive and engaging user experience with smooth workflows.',
            details: ['Intuitive navigation', 'Smooth interactions', 'User feedback', 'Accessibility']
          },
          {
            title: 'Quality Assurance',
            description: 'Rigorous testing and quality control for reliable and bug-free applications.',
            details: ['Testing protocols', 'Bug tracking', 'Quality metrics', 'Performance testing']
          }
        ]
    }
  }

  // Enhanced project results
  const getProjectResults = (category: string) => {
    switch (category) {
      case 'Full-Stack':
        return [
          'Fully functional web application',
          'Scalable architecture',
          'Optimized performance',
          'Secure user data handling'
        ]
      case 'Frontend':
        return [
          'Beautiful, responsive interface',
          'Fast loading times',
          'Excellent user experience',
          'Mobile-first design'
        ]
      case 'UI/UX':
        return [
          'User-centered design solution',
          'Improved user engagement',
          'Streamlined user flows',
          'Professional design system'
        ]
      default:
        return [
          'High-quality deliverable',
          'Client satisfaction',
          'Modern design standards',
          'Professional implementation'
        ]
    }
  }

  // Generate project hero image based on project ID
  const renderProjectHeroImage = () => {
    const baseClasses = "w-full h-64 md:h-80 rounded-xl overflow-hidden relative"
    
    switch (project.id) {
      case 1: // E-commerce Platform
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700`}>
            <div className="absolute inset-0 p-6">
              <div className="h-full bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-24 h-3 bg-white/30 rounded"></div>
                    <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-16 bg-white/20 rounded-lg"></div>
                    <div className="h-16 bg-white/20 rounded-lg"></div>
                    <div className="h-16 bg-white/20 rounded-lg"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-white/20 rounded w-3/4"></div>
                    <div className="h-4 bg-white/20 rounded w-1/2"></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="w-20 h-6 bg-white/30 rounded"></div>
                    <div className="w-16 h-8 bg-white/40 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case 2: // Task Management App
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-pink-600 via-purple-600 to-violet-700`}>
            <div className="absolute inset-0 p-6">
              <div className="h-full bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-32 h-3 bg-white/30 rounded"></div>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-5 bg-white/20 rounded"></div>
                    <div className="h-5 bg-white/20 rounded w-4/5"></div>
                    <div className="h-5 bg-white/20 rounded w-3/5"></div>
                    <div className="h-5 bg-white/20 rounded w-2/3"></div>
                  </div>
                  <div className="w-24 h-4 bg-white/30 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        )
      case 3: // Portfolio Website
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700`}>
            <div className="absolute inset-0 p-6">
              <div className="h-full bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-20 h-3 bg-white/30 rounded"></div>
                    <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 bg-white/20 rounded-lg"></div>
                    <div className="h-20 bg-white/20 rounded-lg"></div>
                  </div>
                  <div className="w-32 h-5 bg-white/40 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        )
      case 4: // Weather Dashboard
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-700`}>
            <div className="absolute inset-0 p-6">
              <div className="h-full bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-28 h-3 bg-white/30 rounded"></div>
                    <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-3"></div>
                    <div className="w-32 h-4 bg-white/30 rounded mx-auto"></div>
                  </div>
                  <div className="w-28 h-4 bg-white/30 rounded mx-auto"></div>
                </div>
              </div>
            </div>
          </div>
        )
      case 5: // Social Media Dashboard
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-purple-600 via-pink-600 to-rose-700`}>
            <div className="absolute inset-0 p-6">
              <div className="h-full bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-20 h-3 bg-white/30 rounded"></div>
                    <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-white/20 rounded"></div>
                    <div className="h-4 bg-white/20 rounded w-4/5"></div>
                    <div className="h-4 bg-white/20 rounded w-3/5"></div>
                  </div>
                  <div className="w-28 h-4 bg-white/30 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        )
      case 6: // Mobile App Design
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-orange-600 via-red-600 to-pink-700`}>
            <div className="absolute inset-0 p-6">
              <div className="h-full bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
                <div className="p-4 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="w-20 h-3 bg-white/30 rounded"></div>
                    <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-lg mx-auto mb-3"></div>
                    <div className="w-28 h-4 bg-white/30 rounded mx-auto"></div>
                  </div>
                  <div className="w-20 h-4 bg-white/30 rounded mx-auto"></div>
                </div>
              </div>
            </div>
          </div>
        )
      default:
        return (
          <div className={`${baseClasses} bg-gradient-to-br from-gray-600 to-gray-700`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl text-white/50">📱</div>
            </div>
          </div>
        )
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          
          {/* Modal Content */}
          <motion.div
            className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto bg-gray-900 rounded-3xl border border-gray-700 shadow-2xl"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative p-8 border-b border-gray-700">
              {/* Background Gradient */}
              <div 
                className="absolute inset-0 rounded-t-3xl opacity-20"
                style={{
                  background: `
                    radial-gradient(ellipse at 30% 20%, ${theme.colors.cursorAI.deepPurple} 0%, transparent 50%),
                    radial-gradient(ellipse at 70% 80%, ${theme.colors.cursorAI.brightGreen} 0%, transparent 50%)
                  `,
                }}
              />
              
              <div className="relative z-10">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 bg-gray-800/50 hover:bg-gray-700/50 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Project Header */}
                <div className="text-center">
                  <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full mb-4">
                    <span className="text-purple-300 text-sm font-medium">{project.category}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{project.title}</h2>
                  <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">{project.description}</p>
                </div>
              </div>
            </div>

            {/* Project Hero Image */}
            <div className="p-8 pb-0">
              {renderProjectHeroImage()}
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-8">
                  {/* Project Features - Enhanced Accordion */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mr-3"></span>
                      Key Features
                    </h3>
                    <div className="space-y-3">
                      {getProjectFeatures(project.category).map((feature, index) => (
                        <motion.div
                          key={index}
                          className="bg-gray-800/50 border border-gray-700/50 rounded-lg overflow-hidden"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <button
                            onClick={() => toggleFeature(feature.title)}
                            className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-700/30 transition-colors duration-200 group"
                          >
                            <div className="flex items-center">
                              <span className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></span>
                              <span className="text-gray-300 font-medium group-hover:text-white transition-colors duration-200">{feature.title}</span>
                            </div>
                            <motion.div
                              animate={{ rotate: openFeature === feature.title ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-gray-400 group-hover:text-white transition-colors duration-200"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </motion.div>
                          </button>
                          
                          <AnimatePresence>
                            {openFeature === feature.title && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4 border-t border-gray-700/50">
                                  <p className="text-gray-300 text-sm mt-3 mb-4 leading-relaxed">
                                    {feature.description}
                                  </p>
                                  <div className="grid grid-cols-1 gap-2">
                                    {feature.details.map((detail, detailIndex) => (
                                      <motion.div 
                                        key={detailIndex} 
                                        className="flex items-center text-sm text-gray-400"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: detailIndex * 0.05 }}
                                      >
                                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                                        {detail}
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3"></span>
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <motion.span
                          key={index}
                          className="px-3 py-2 bg-gradient-to-r from-gray-800/50 to-gray-700/50 border border-gray-600/50 rounded-lg text-gray-300 text-sm hover:border-gray-500/50 hover:text-white transition-all duration-200"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <motion.div
                  className="space-y-8"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {/* Project Results - Enhanced Accordion */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <span className="w-2 h-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full mr-3"></span>
                      What Was Delivered
                    </h3>
                    <div className="space-y-3">
                      {getProjectResults(project.category).map((result, index) => (
                        <motion.div
                          key={index}
                          className="bg-gray-800/50 border border-gray-700/50 rounded-lg overflow-hidden"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <button
                            onClick={() => toggleResult(result)}
                            className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-700/30 transition-colors duration-200 group"
                          >
                            <div className="flex items-center">
                              <span className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></span>
                              <span className="text-gray-300 font-medium group-hover:text-white transition-colors duration-200">{result}</span>
                            </div>
                            <motion.div
                              animate={{ rotate: openResult === result ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-gray-400 group-hover:text-white transition-colors duration-200"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </motion.div>
                          </button>
                          
                          <AnimatePresence>
                            {openResult === result && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4 border-t border-gray-700/50">
                                  <p className="text-gray-300 text-sm mt-3 mb-4 leading-relaxed">
                                    This feature was successfully implemented and delivered as part of the project requirements.
                                  </p>
                                  <div className="grid grid-cols-1 gap-2">
                                    <div className="flex items-center text-sm text-gray-400">
                                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></span>
                                      Feature fully functional and tested
                                    </div>
                                    <div className="flex items-center text-sm text-gray-400">
                                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></span>
                                      Client approval received
                                    </div>
                                    <div className="flex items-center text-sm text-gray-400">
                                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></span>
                                      Documentation provided
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Project Process - Enhanced Accordion */}
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <span className="w-2 h-2 bg-gradient-to-r from-teal-400 to-blue-400 rounded-full mr-3"></span>
                      Development Process
                    </h3>
                    <div className="space-y-3">
                      {[
                        { step: 1, title: 'Discovery & Planning', color: 'from-purple-500 to-pink-500', description: 'Understanding the project requirements, scope, and technical feasibility. Planning the architecture, database, and API structure.', details: ['Requirement gathering and analysis', 'Project scope definition', 'Technical feasibility assessment'] },
                        { step: 2, title: 'Design & Prototyping', color: 'from-blue-500 to-cyan-500', description: 'Creating detailed designs, wireframes, and interactive prototypes to plan the user experience and visual design.', details: ['UI/UX design with Figma/Sketch', 'Database schema design', 'Interactive prototypes'] },
                        { step: 3, title: 'Development & Testing', color: 'from-green-500 to-emerald-500', description: 'Building the application with focus on quality, performance, and security. Conducting thorough testing at every stage.', details: ['Frontend development (React, Next.js)', 'Backend development (Node.js, Express)', 'Comprehensive testing (Unit, Integration, E2E)'] },
                        { step: 4, title: 'Deployment & Launch', color: 'from-orange-500 to-red-500', description: 'Preparing the application for production, setting up infrastructure, and launching the product successfully.', details: ['Infrastructure setup (AWS, Vercel, Heroku)', 'SSL certificate configuration', 'Monitoring and logging setup'] }
                      ].map((process, index) => (
                        <motion.div
                          key={index}
                          className="bg-gray-800/50 border border-gray-700/50 rounded-lg overflow-hidden"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <button
                            onClick={() => toggleProcess(process.title)}
                            className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-700/30 transition-colors duration-200 group"
                          >
                            <div className="flex items-center">
                              <span className={`w-6 h-6 bg-gradient-to-r ${process.color} rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 group-hover:scale-110 transition-transform duration-200`}>
                                {process.step}
                              </span>
                              <span className="text-gray-300 font-medium group-hover:text-white transition-colors duration-200">{process.title}</span>
                            </div>
                            <motion.div
                              animate={{ rotate: openProcess === process.title ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-gray-400 group-hover:text-white transition-colors duration-200"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </motion.div>
                          </button>
                          
                          <AnimatePresence>
                            {openProcess === process.title && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4 border-t border-gray-700/50">
                                  <p className="text-gray-300 text-sm mt-3 mb-4 leading-relaxed">
                                    {process.description}
                                  </p>
                                  <div className="grid grid-cols-1 gap-2">
                                    {process.details.map((detail, detailIndex) => (
                                      <motion.div 
                                        key={detailIndex} 
                                        className="flex items-center text-sm text-gray-400"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: detailIndex * 0.05 }}
                                      >
                                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                                        {detail}
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Call to Action */}
              <div className="mt-12 text-center">
                <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 border border-gray-600/50 rounded-2xl p-8">
                  <h3 className="text-2xl font-semibold text-white mb-4">Ready to Build Something Amazing?</h3>
                  <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                    Let&apos;s discuss your project and create something that exceeds your expectations. 
                    I&apos;m here to bring your ideas to life with the same quality and attention to detail.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Live Demo
                    </motion.a>
                    <motion.button
                      onClick={onClose}
                      className="px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-600 text-white font-semibold rounded-xl hover:from-gray-600 hover:to-gray-500 transition-all duration-300 transform hover:scale-105"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Get In Touch
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
