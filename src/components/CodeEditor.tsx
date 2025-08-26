'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function CodeEditor() {
  const [activeTab, setActiveTab] = useState('about')
  const [sidebarVisible, setSidebarVisible] = useState(true)

  const tabs = [
    { id: 'about', name: 'about.js', icon: '👨‍💻' },
    { id: 'skills', name: 'skills.js', icon: '⚡' },
    { id: 'services', name: 'services.js', icon: '🚀' },
    { id: 'contact', name: 'contact.js', icon: '📧' }
  ]

  return (
    <section id="about" className="py-8 sm:py-12 md:py-16 lg:py-20 px-2 sm:px-4">
      <div className="max-w-6xl mx-auto">
        {/* Code Editor Container with MacBook design */}
        <motion.div
          className="relative bg-gray-900 rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-2xl overflow-hidden border border-gray-700"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Menu Bar - macOS Style */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-3 sm:px-4 md:px-6 py-2 border-b border-gray-600">
            <div className="flex items-center justify-between text-xs text-gray-300">
              <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
                <span className="font-medium text-xs sm:text-sm">CodeEditor</span>
                <span className="text-gray-500 hidden sm:inline">|</span>
                <span className="hover:text-white cursor-pointer transition-colors text-xs sm:text-sm">File</span>
                <span className="hover:text-white cursor-pointer transition-colors text-xs sm:text-sm">Edit</span>
                <button 
                  className="hover:text-white cursor-pointer transition-colors text-xs sm:text-sm"
                  onClick={() => setSidebarVisible(!sidebarVisible)}
                >
                  View
                </button>
                <span className="hover:text-white cursor-pointer transition-colors text-xs sm:text-sm hidden md:inline">Terminal</span>
                <span className="hover:text-white cursor-pointer transition-colors text-xs sm:text-sm hidden md:inline">Help</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-500 text-xs hidden md:inline">Portfolio v1.0</span>
                <span className="text-gray-500 hidden md:inline">|</span>
                <span className="text-green-400">●</span>
                <span className="text-gray-400 text-xs sm:text-sm">Ready</span>
              </div>
            </div>
          </div>

          {/* File Tabs - Enhanced macOS Style */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-3 sm:px-4 md:px-6 py-2 sm:py-3 border-b border-gray-600">
            <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
              {/* Enhanced Window Controls */}
              <div className="flex space-x-2">
                <motion.div 
                  className="w-3 h-3 bg-red-500 rounded-full cursor-pointer shadow-sm"
                  whileHover={{ scale: 1.1, backgroundColor: "#ef4444" }}
                  whileTap={{ scale: 0.9 }}
                  title="Close"
                />
                <motion.div 
                  className="w-3 h-3 bg-yellow-500 rounded-full cursor-pointer shadow-sm"
                  whileHover={{ scale: 1.1, backgroundColor: "#eab308" }}
                  whileTap={{ scale: 0.9 }}
                  title="Minimize"
                />
                <motion.div 
                  className="w-3 h-3 bg-green-500 rounded-full cursor-pointer shadow-sm"
                  whileHover={{ scale: 1.1, backgroundColor: "#22c55e" }}
                  whileTap={{ scale: 0.9 }}
                  title="Maximize"
                />
              </div>
              
              {/* Enhanced Tab Navigation */}
              <div className="flex space-x-1 overflow-x-auto flex-1">
                {tabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-2 sm:px-3 md:px-6 py-1.5 sm:py-2 md:py-2.5 rounded-t-lg text-xs sm:text-sm font-mono transition-all duration-300 flex items-center space-x-1 sm:space-x-2 relative whitespace-nowrap flex-shrink-0 ${
                      activeTab === tab.id
                        ? 'bg-gray-700 text-white border-b-2 border-blue-500 shadow-lg'
                        : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800/50'
                    }`}
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 0 }}
                  >
                    <span className="text-sm sm:text-base">{tab.icon}</span>
                    <span className="hidden sm:inline">{tab.name}</span>
                    {activeTab === tab.id && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-transparent rounded-t-lg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Tab Actions */}
              <div className="ml-auto flex items-center space-x-1 sm:space-x-2">
                <motion.button
                  className="p-1 sm:p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Split Editor"
                >
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </motion.button>
                <motion.button
                  className="p-1 sm:p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Settings"
                >
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[600px]">
            {/* Main Content */}
            <div className="flex-1 p-2 sm:p-3 md:p-4 lg:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  {activeTab === 'about' && (
                    <div className="space-y-2 sm:space-y-3 md:space-y-4">
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 md:mb-4">About Me</h2>
                      <div className="bg-gray-800 rounded-lg p-2 sm:p-3 md:p-4 border border-gray-700 font-mono text-xs sm:text-sm overflow-hidden sm:overflow-x-auto">
                        <div className="space-y-1">
                          <div className="flex items-center">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">1</span>
                            <span className="text-purple-400 text-xs sm:text-sm">class</span>
                            <span className="text-white ml-1 sm:ml-2 text-xs sm:text-sm">GabrielSacro</span>
                            <span className="text-yellow-400 ml-1 sm:ml-2 text-xs sm:text-sm">{'{'}</span>
                          </div>
                          <div className="flex items-center ml-3 sm:ml-4 md:ml-8">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">2</span>
                            <span className="text-purple-400 text-xs sm:text-sm">constructor</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">()</span>
                            <span className="text-yellow-400 ml-1 sm:ml-2 text-xs sm:text-sm">{'{'}</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">3</span>
                            <span className="text-purple-400 text-xs sm:text-sm">this</span>
                            <span className="text-white text-xs sm:text-sm">.</span>
                            <span className="text-blue-400 text-xs sm:text-sm">name</span>
                            <span className="text-white text-xs sm:text-sm">=</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Gabriel Sacro&quot;</span>
                            <span className="text-white text-xs sm:text-sm">;</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">4</span>
                            <span className="text-purple-400 text-xs sm:text-sm">this</span>
                            <span className="text-white text-xs sm:text-sm">.</span>
                            <span className="text-blue-400 text-xs sm:text-sm">role</span>
                            <span className="text-white text-xs sm:text-sm">=</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;UI/UX Designer &amp; Frontend Developer&quot;</span>
                            <span className="text-white text-xs sm:text-sm">;</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">5</span>
                            <span className="text-purple-400 text-xs sm:text-sm">this</span>
                            <span className="text-white text-xs sm:text-sm">.</span>
                            <span className="text-blue-400 text-xs sm:text-sm">location</span>
                            <span className="text-white text-xs sm:text-sm">=</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Philippines&quot;</span>
                            <span className="text-white text-xs sm:text-sm">;</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">6</span>
                            <span className="text-purple-400 text-xs sm:text-sm">this</span>
                            <span className="text-white text-xs sm:text-sm">.</span>
                            <span className="text-blue-400 text-xs sm:text-sm">passion</span>
                            <span className="text-white text-xs sm:text-sm">=</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Creating beautiful, functional web experiences&quot;</span>
                            <span className="text-white text-xs sm:text-sm">;</span>
                          </div>
                          <div className="flex items-center ml-3 sm:ml-4 md:ml-8">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">7</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">{'}'}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">8</span>
                          </div>
                          <div className="flex items-center ml-3 sm:ml-4 md:ml-8">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">9</span>
                            <span className="text-purple-400 text-xs sm:text-sm">getBackground</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">()</span>
                            <span className="text-yellow-400 ml-1 sm:ml-2 text-xs sm:text-sm">{'{'}</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">10</span>
                            <span className="text-purple-400 text-xs sm:text-sm">return</span>
                            <span className="text-yellow-400 ml-1 sm:ml-2 text-xs sm:text-sm">{'{'}</span>
                          </div>
                          <div className="flex items-center ml-9 sm:ml-12 md:ml-24">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">11</span>
                            <span className="text-blue-400 text-xs sm:text-sm">education</span>
                            <span className="text-white text-xs sm:text-sm">:</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Bachelor of Science in Information Technology&quot;</span>
                            <span className="text-white text-xs sm:text-sm">,</span>
                          </div>
                          <div className="flex items-center ml-9 sm:ml-12 md:ml-24">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">12</span>
                            <span className="text-blue-400 text-xs sm:text-sm">experience</span>
                            <span className="text-white text-xs sm:text-sm">:</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;3+ years in web development&quot;</span>
                            <span className="text-white text-xs sm:text-sm">,</span>
                          </div>
                          <div className="flex items-center ml-9 sm:ml-12 md:ml-24">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">13</span>
                            <span className="text-blue-400 text-xs sm:text-sm">focus</span>
                            <span className="text-white text-xs sm:text-sm">:</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Modern UI/UX and responsive design&quot;</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">14</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">{'}'}</span>
                            <span className="text-white text-xs sm:text-sm">;</span>
                          </div>
                          <div className="flex items-center ml-3 sm:ml-4 md:ml-8">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">15</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">{'}'}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">16</span>
                          </div>
                          <div className="flex items-center ml-3 sm:ml-4 md:ml-8">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">17</span>
                            <span className="text-purple-400 text-xs sm:text-sm">getPersonality</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">()</span>
                            <span className="text-yellow-400 ml-1 sm:ml-2 text-xs sm:text-sm">{'{'}</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">18</span>
                            <span className="text-purple-400 text-xs sm:text-sm">return</span>
                            <span className="text-yellow-400 ml-1 sm:ml-2 text-xs sm:text-sm">{'{'}</span>
                          </div>
                          <div className="flex items-center ml-9 sm:ml-12 md:ml-24">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">19</span>
                            <span className="text-blue-400 text-xs sm:text-sm">creative</span>
                            <span className="text-white text-xs sm:text-sm">:</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Always thinking outside the box&quot;</span>
                            <span className="text-white text-xs sm:text-sm">,</span>
                          </div>
                          <div className="flex items-center ml-9 sm:ml-12 md:ml-24">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">20</span>
                            <span className="text-blue-400 text-xs sm:text-sm">detail</span>
                            <span className="text-white text-xs sm:text-sm">:</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Pixel-perfect attention to detail&quot;</span>
                            <span className="text-white text-xs sm:text-sm">,</span>
                          </div>
                          <div className="flex items-center ml-9 sm:ml-12 md:ml-24">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">21</span>
                            <span className="text-blue-400 text-xs sm:text-sm">collaborative</span>
                            <span className="text-white text-xs sm:text-sm">:</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Great team player and communicator&quot;</span>
                            <span className="text-white text-xs sm:text-sm">,</span>
                          </div>
                          <div className="flex items-center ml-9 sm:ml-12 md:ml-24">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">22</span>
                            <span className="text-blue-400 text-xs sm:text-sm">learning</span>
                            <span className="text-white text-xs sm:text-sm">:</span>
                            <span className="text-green-400 text-xs sm:text-sm">&quot;Constantly learning new technologies&quot;</span>
                          </div>
                          <div className="flex items-center ml-6 sm:ml-8 md:ml-16">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">23</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">{'}'}</span>
                            <span className="text-white text-xs sm:text-sm">;</span>
                          </div>
                          <div className="flex items-center ml-3 sm:ml-4 md:ml-8">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">24</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">{'}'}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">25</span>
                            <span className="text-yellow-400 text-xs sm:text-sm">{'}'}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-gray-500 w-6 sm:w-8 md:w-12 text-right mr-1 sm:mr-2 md:mr-4 select-none text-xs sm:text-sm">26</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'skills' && (
                    <div className="space-y-6">
                      <h2 className="text-2xl font-bold text-white mb-4">Skills & Technologies</h2>
                      
                      {/* Technical Skills */}
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                          <span className="text-2xl mr-3">⚡</span>
                          Technical Skills
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="bg-blue-600/20 p-4 rounded border border-blue-500/30">
                            <h4 className="text-blue-300 font-semibold mb-3">Frontend Development</h4>
                            <div className="space-y-2">
                              {['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'].map((skill, i) => (
                                <div key={i} className="flex justify-between items-center">
                                  <span className="text-gray-300 text-sm">{skill}</span>
                                  <div className="w-20 bg-gray-700 rounded-full h-2">
                                    <motion.div
                                      className="bg-blue-500 h-2 rounded-full"
                                      initial={{ width: 0 }}
                                      animate={{ width: `${85 + i * 2}%` }}
                                      transition={{ delay: i * 0.1, duration: 1 }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="bg-purple-600/20 p-4 rounded border border-purple-500/30">
                            <h4 className="text-purple-300 font-semibold mb-3">Design & UX</h4>
                            <div className="space-y-2">
                              {['UI/UX Design', 'Figma', 'Prototyping', 'User Research', 'Design Systems'].map((skill, i) => (
                                <div key={i} className="flex justify-between items-center">
                                  <span className="text-gray-300 text-sm">{skill}</span>
                                  <div className="w-20 bg-gray-700 rounded-full h-2">
                                    <motion.div
                                      className="bg-purple-500 h-2 rounded-full"
                                      initial={{ width: 0 }}
                                      animate={{ width: `${80 + i * 3}%` }}
                                      transition={{ delay: i * 0.1, duration: 1 }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Soft Skills */}
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                          <span className="text-2xl mr-3">🧠</span>
                          Soft Skills
                        </h3>
                        <div className="grid md:grid-cols-3 gap-3">
                          {[
                            { skill: "Problem Solving", icon: "🔍", color: "from-green-500 to-emerald-500" },
                            { skill: "Communication", icon: "💬", color: "from-blue-500 to-cyan-500" },
                            { skill: "Team Collaboration", icon: "🤝", color: "from-purple-500 to-pink-500" },
                            { skill: "Time Management", icon: "⏰", color: "from-yellow-500 to-orange-500" },
                            { skill: "Creative Thinking", icon: "💡", color: "from-indigo-500 to-purple-500" },
                            { skill: "Adaptability", icon: "🔄", color: "from-red-500 to-pink-500" }
                          ].map((item, i) => (
                            <motion.div
                              key={i}
                              className={`bg-gradient-to-br ${item.color}/20 border border-${item.color.split('-')[1]}-500/30 rounded-lg p-3 text-center`}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                              whileHover={{ scale: 1.05, y: -5 }}
                            >
                              <div className="text-xl mb-2">{item.icon}</div>
                              <h4 className="text-sm font-medium text-white">{item.skill}</h4>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'services' && (
                    <div className="space-y-6">
                      <h2 className="text-2xl font-bold text-white mb-4">Services I Offer</h2>
                      <div className="grid md:grid-cols-3 gap-6">
                        {/* UI/UX Design */}
                        <motion.div
                          className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6"
                          whileHover={{ scale: 1.02, y: -5 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                        >
                          <div className="text-4xl mb-4">🎨</div>
                          <h3 className="text-xl font-semibold text-white mb-3">UI/UX Design</h3>
                          <p className="text-gray-300 text-sm mb-4">
                            User-centered design solutions combining aesthetics with functionality.
                          </p>
                          <ul className="space-y-2 mb-4">
                            {["User Research", "Wireframing", "Prototyping", "Usability Testing"].map((item, i) => (
                              <li key={i} className="flex items-center text-gray-300 text-xs">
                                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                          <motion.button
                            className="w-full bg-purple-600/30 text-purple-300 py-2 px-4 rounded-lg border border-purple-500/30 hover:bg-purple-600/50 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Get Started
                          </motion.button>
                        </motion.div>

                        {/* Frontend Development */}
                        <motion.div
                          className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6"
                          whileHover={{ scale: 1.02, y: -5 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="text-4xl mb-4">⚡</div>
                          <h3 className="text-xl font-semibold text-white mb-3">Frontend Development</h3>
                          <p className="text-gray-300 text-sm mb-4">
                            Modern, responsive web applications with cutting-edge technologies.
                          </p>
                          <ul className="space-y-2 mb-4">
                            {["React & Next.js", "TypeScript", "Responsive Design", "Performance Optimization"].map((item, i) => (
                              <li key={i} className="flex items-center text-gray-300 text-xs">
                                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                          <motion.button
                            className="w-full bg-blue-600/30 text-blue-300 py-2 px-4 rounded-lg border border-blue-500/30 hover:bg-blue-600/50 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Get Started
                          </motion.button>
                        </motion.div>

                        {/* Landing Pages */}
                        <motion.div
                          className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-xl p-6"
                          whileHover={{ scale: 1.02, y: -5 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <div className="text-4xl mb-4">🚀</div>
                          <h3 className="text-xl font-semibold text-white mb-3">Landing Pages</h3>
                          <p className="text-gray-300 text-sm mb-4">
                            High-converting pages designed to capture attention and drive action.
                          </p>
                          <ul className="space-y-2 mb-4">
                            {["Conversion Design", "A/B Testing", "SEO Optimization", "Fast Loading"].map((item, i) => (
                              <li key={i} className="flex items-center text-gray-300 text-xs">
                                <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-2"></div>
                                {item}
                              </li>
                            ))}
                          </ul>
                          <motion.button
                            className="w-full bg-green-600/30 text-green-300 py-2 px-4 rounded-lg border border-green-500/30 hover:bg-green-600/50 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Get Started
                          </motion.button>
                        </motion.div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'contact' && (
                    <div className="space-y-6">
                      <h2 className="text-2xl font-bold text-white mb-4">Get In Touch</h2>
                      
                      {/* Contact Info Cards */}
                      <div className="grid md:grid-cols-3 gap-6 mb-6">
                        <motion.div
                          className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-xl p-6"
                          whileHover={{ scale: 1.02, y: -5 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                        >
                          <div className="text-3xl mb-3">📧</div>
                          <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                          <p className="text-blue-300 text-sm mb-3">gabriel.sacro@example.com</p>
                          <motion.button
                            className="w-full bg-blue-600/30 text-blue-300 py-2 px-4 rounded-lg border border-blue-500/30 hover:bg-blue-600/50 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => window.open('mailto:gabriel.sacro@example.com')}
                          >
                            Send Email
                          </motion.button>
                        </motion.div>

                        <motion.div
                          className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-xl p-6"
                          whileHover={{ scale: 1.02, y: -5 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="text-3xl mb-3">📱</div>
                          <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                          <p className="text-green-300 text-sm mb-3">+63 912 345 6789</p>
                          <motion.button
                            className="w-full bg-green-600/30 text-green-300 py-2 px-4 rounded-lg border border-green-500/30 hover:bg-green-600/50 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => window.open('tel:+639123456789')}
                          >
                            Call Now
                          </motion.button>
                        </motion.div>

                        <motion.div
                          className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6"
                          whileHover={{ scale: 1.02, y: -5 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <div className="text-3xl mb-3">📍</div>
                          <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
                          <p className="text-purple-300 text-sm mb-3">Manila, Philippines</p>
                          <motion.button
                            className="w-full bg-purple-600/30 text-purple-300 py-2 px-4 rounded-lg border border-purple-500/30 hover:bg-purple-600/50 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            View Map
                          </motion.button>
                        </motion.div>
                      </div>

                      {/* Social Media */}
                      <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                          <span className="text-2xl mr-3">🌐</span>
                          Connect With Me
                        </h3>
                        <div className="flex flex-wrap gap-4 justify-center">
                          {[
                            { platform: "LinkedIn", icon: "💼", url: "linkedin.com/in/gabrielsacro", color: "from-blue-600 to-blue-700" },
                            { platform: "GitHub", icon: "🐙", url: "github.com/gabrielsacro", color: "from-gray-700 to-gray-800" },
                            { platform: "Twitter", icon: "🐦", url: "@gabrielsacro", color: "from-sky-500 to-sky-600" },
                            { platform: "Instagram", icon: "📸", url: "@gabrielsacro.design", color: "from-pink-500 to-pink-600" }
                          ].map((item, i) => (
                            <motion.a
                              key={i}
                              href={`https://${item.url}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`bg-gradient-to-br ${item.color}/20 border border-${item.color.split('-')[1]}-500/30 rounded-lg p-4 text-center min-w-[120px]`}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.4 + i * 0.1 }}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <div className="text-2xl mb-2">{item.icon}</div>
                              <h4 className="text-sm font-medium text-white mb-1">{item.platform}</h4>
                              <p className="text-xs text-gray-400">{item.url}</p>
                            </motion.a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* AI Chat Panel */}
            <div className="hidden lg:block w-80 bg-gray-800 border-l border-gray-700 p-4">
              <div className="mb-4">
                <motion.h3 
                  className="text-white font-semibold text-sm mb-2 flex items-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.span 
                    className="mr-2 text-xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    🤖
                  </motion.span>
                  Portfolio Assistant
                </motion.h3>
                
                <motion.div 
                  className="bg-gray-700 rounded-lg p-3 cursor-pointer"
                  whileHover={{ 
                    scale: 1.02,
                    backgroundColor: "rgb(55, 65, 81)",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <motion.p 
                    className="text-gray-300 text-xs"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    {activeTab === 'about' && "Hi! I'm Gabriel, a passionate developer who loves creating beautiful web experiences. Let me show you around my portfolio!"}
                    {activeTab === 'skills' && "Here are my technical and soft skills. I'm always learning and expanding my toolkit to deliver the best solutions!"}
                    {activeTab === 'services' && "I provide comprehensive digital solutions from concept to deployment. Let me show you what I can do for your project!"}
                    {activeTab === 'contact' && "Ready to work together? I'm available for new projects and would love to hear about your ideas!"}
                  </motion.p>
                </motion.div>
              </div>

              <div className="space-y-3">
                {/* Current Tab */}
                <motion.div 
                  className="bg-blue-500/20 border border-blue-500/30 rounded-lg p-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-blue-400 text-xs font-medium">Current Tab</p>
                    <span className="text-blue-300 text-xs px-2 py-1 bg-blue-500/30 rounded-full">
                      {activeTab}
                    </span>
                  </div>
                </motion.div>

                {/* Status */}
                <motion.div 
                  className="bg-green-500/20 border border-green-500/30 rounded-lg p-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-green-400 text-xs font-medium">Status</p>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-300 text-xs">Operational</span>
                    </div>
                  </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div 
                  className="bg-gray-700/50 border border-gray-600/30 rounded-lg p-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <p className="text-gray-400 text-xs font-medium mb-2">Quick Actions</p>
                  <div className="flex space-x-2">
                    {tabs.map((tab) => (
                      <motion.button
                        key={tab.id}
                        className={`text-xs px-2 py-1 rounded hover:bg-gray-600 transition-colors ${
                          activeTab === tab.id 
                            ? 'bg-blue-500/30 text-blue-300' 
                            : 'bg-gray-600/30 text-gray-300 hover:bg-gray-600/50'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        {tab.name.split('.')[0]}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Status Bar - macOS Style */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-2 border-t border-gray-600">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center space-x-4">
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  Portfolio Assistant Online
                </span>
                <span className="text-gray-500">|</span>
                <span>Tab: {activeTab}</span>
                <span className="text-gray-500">|</span>
                <span>Ready</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                  TypeScript
                </span>
                <span className="text-gray-500">|</span>
                <span>UTF-8</span>
                <span className="text-gray-500">|</span>
                <span>GMT+8</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
