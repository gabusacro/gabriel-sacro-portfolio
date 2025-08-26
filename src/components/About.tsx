'use client'

import { motion } from 'framer-motion'

export default function About() {
  const values = [
    {
      icon: "🎨",
      title: "Creativity First",
      description: "I approach every project with fresh eyes and innovative thinking, ensuring unique solutions that stand out."
    },
    {
      icon: "🔧",
      title: "Problem Solver",
      description: "Complex challenges excite me. I break them down into manageable pieces and craft elegant solutions."
    },
    {
      icon: "📚",
      title: "Always Learning",
      description: "Technology evolves rapidly, and I stay ahead by continuously exploring new tools, frameworks, and design trends."
    }
  ]

  const skills = [
    "UI/UX Design", "React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion",
    "Responsive Design", "User Research", "Prototyping", "Design Systems"
  ]

  return (
    <section id="about" className="py-20 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Me
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            I&apos;m passionate about creating digital experiences that not only look stunning but also solve real user problems. 
            Every pixel, every interaction, and every line of code is crafted with purpose.
          </p>
        </motion.div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6 bg-neutral-700 rounded-xl hover:bg-neutral-600 transition-colors duration-300"
            >
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
              <p className="text-neutral-300">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold text-white mb-8">Skills & Technologies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-emerald-500 text-white rounded-full text-sm font-medium"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
