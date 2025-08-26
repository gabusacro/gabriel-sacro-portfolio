'use client'

import { motion } from 'framer-motion'
import { theme } from '../lib/theme'

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center relative overflow-hidden px-4 pt-32 md:pt-36 lg:pt-40">
      {/* Soft, colored, drop-like Cursor AI background gradient */}
      <div 
        className="absolute inset-0 rounded-3xl mx-4 mt-24 mb-4"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, ${theme.colors.cursorAI.deepPurple} 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, ${theme.colors.cursorAI.brightGreen} 0%, transparent 40%),
            radial-gradient(ellipse at 50% 50%, ${theme.colors.cursorAI.warmOrange} 0%, transparent 50%),
            linear-gradient(135deg, 
              ${theme.colors.cursorAI.deepPurple} 0%, 
              ${theme.colors.cursorAI.magenta} 25%, 
              ${theme.colors.cursorAI.warmOrange} 50%, 
              ${theme.colors.cursorAI.brightGreen} 75%, 
              ${theme.colors.cursorAI.blueGreen} 100%)
          `,
          filter: 'blur(0.3px)',
        }}
      />
      
      {/* Seamless blend overlay to fade into black background */}
      <div 
        className="absolute inset-0 rounded-3xl mx-4 mt-24 mb-4"
        style={{
          background: `
            radial-gradient(circle at 50% 0%, transparent 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,1) 70%),
            radial-gradient(circle at 0% 50%, transparent 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,1) 70%),
            radial-gradient(circle at 100% 50%, transparent 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,1) 70%)
          `,
        }}
      />
      
      {/* Enhanced green and blue overlay for more visibility */}
      <div 
        className="absolute inset-0 rounded-3xl mx-4 mt-24 mb-4"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, ${theme.colors.cursorAI.warmOrange}70 0%, transparent 30%),
            radial-gradient(circle at 80% 20%, ${theme.colors.cursorAI.blueGreen}70 0%, transparent 30%)
          `,
          filter: 'blur(0.5px)',
        }}
      />
      
      {/* Animated background elements with theme colors */}
      <div className="absolute inset-0 mx-4 mt-24 mb-4">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl"
          style={{ backgroundColor: `${theme.colors.cursorAI.magenta}20` }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: `${theme.colors.cursorAI.brightGreen}20` }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Name */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6"
          style={{ color: theme.colors.base.white }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Gabriel Sacro
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-xl md:text-2xl mb-16 leading-relaxed"
          style={{ color: theme.colors.base.gray[100] }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Creative UI/UX Designer & Frontend Developer — crafting smooth, modern, and responsive web experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ y: -2 }}
        >
          <motion.button
            className="px-8 py-4 font-semibold rounded-2xl shadow-lg transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
            style={{ 
              backgroundColor: theme.colors.base.dark,
              color: theme.colors.base.white,
              border: `1px solid ${theme.colors.base.gray[700]}`,
              borderRadius: '16px'
            }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
          </motion.button>
          
          <motion.button
            className="px-8 py-4 font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
            style={{ 
              backgroundColor: theme.colors.base.dark,
              color: theme.colors.base.white,
              border: `1px solid ${theme.colors.base.gray[700]}`,
              borderRadius: '16px'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-40 md:bottom-20 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.div
            className="w-6 h-10 border-2 rounded-full flex justify-center"
            style={{ borderColor: theme.colors.base.gray[400] }}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-3 rounded-full mt-2"
              style={{ backgroundColor: theme.colors.base.gray[400] }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
