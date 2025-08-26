'use client'

import { motion } from 'framer-motion'

export default function Services() {
  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "User-centered design solutions that combine aesthetics with functionality. From wireframes to high-fidelity prototypes, I create intuitive and engaging user experiences.",
      features: [
        "User Research & Personas",
        "Wireframing & Prototyping",
        "Interactive Design Systems",
        "Usability Testing",
        "Design Handoffs"
      ]
    },
    {
      icon: "⚡",
      title: "Frontend Development",
      description: "Modern, responsive web applications built with cutting-edge technologies. Clean, maintainable code that delivers exceptional performance and user experience.",
      features: [
        "React & Next.js Development",
        "TypeScript Implementation",
        "Responsive Design",
        "Performance Optimization",
        "Cross-browser Compatibility"
      ]
    },
    {
      icon: "🚀",
      title: "Landing Pages",
      description: "High-converting landing pages designed to capture attention and drive action. Strategic design that maximizes user engagement and conversion rates.",
      features: [
        "Conversion-focused Design",
        "A/B Testing Setup",
        "SEO Optimization",
        "Fast Loading Times",
        "Mobile-first Approach"
      ]
    }
  ]

  return (
    <section id="services" className="py-20 bg-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Services I Offer
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            I provide comprehensive digital solutions to help bring your ideas to life. 
            From concept to deployment, I&apos;m here to make your vision a reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-neutral-700 p-8 rounded-xl hover:bg-neutral-600 transition-all duration-300 group"
            >
              {/* Service Icon */}
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>

              {/* Service Title */}
              <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-neutral-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Service Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + featureIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center text-neutral-300"
                  >
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3 flex-shrink-0"></span>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* Service CTA */}
              <motion.button
                className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-blue-600/10 to-emerald-600/10 rounded-xl border border-blue-500/20"
        >
          <h3 className="text-2xl font-semibold text-white mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-neutral-300 mb-6 max-w-2xl mx-auto">
            Let&apos;s discuss your project requirements and create something amazing together. 
            I&apos;m flexible with project scopes and always happy to provide custom solutions.
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Let&apos;s Talk
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
