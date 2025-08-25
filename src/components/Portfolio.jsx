import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Portfolio = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [selectedCategory, setSelectedCategory] = useState('all')

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6 }
    }
  }

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'web', name: 'Web Apps' },
    { id: 'desktop', name: 'Desktop Apps' },
    { id: 'erp', name: 'ERP Solutions' }
  ]

  const projects = [
    {
      id: 1,
      title: "E-Commerce Mobile App",
      categories: ["mobile"],
      description: "A comprehensive mobile shopping experience with real-time inventory, secure payments, and personalized recommendations.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      technologies: ["React Native", "Node.js", "MongoDB", "Stripe"],
      color: "neon-blue"
    },
    {
      id: 2,
      title: "Corporate Website Platform",
      categories: ["web"],
      description: "Modern, responsive corporate website with CMS, analytics, and SEO optimization for maximum online presence.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      technologies: ["Next.js", "TailwindCSS", "Strapi", "Vercel"],
      color: "neon-purple"
    },
    {
      id: 3,
      title: "Inventory Management System",
      categories: ["desktop", "web"],
      description: "Desktop application for warehouse management with barcode scanning, real-time tracking, and reporting capabilities. Also includes a web dashboard for remote access.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop",
      technologies: ["Electron", "React", "SQLite", "Node.js"],
      color: "neon-green"
    },
    {
      id: 4,
      title: "Hospital Management ERP",
      categories: ["erp", "web"],
      description: "Complete hospital management solution covering patient records, appointments, billing, and resource allocation.",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=500&h=300&fit=crop",
      technologies: ["React", "Node.js", "PostgreSQL", "Redis"],
      color: "neon-blue"
    },
    {
      id: 5,
      title: "Food Delivery App",
      categories: ["mobile", "web"],
      description: "Food delivery platform with real-time tracking, multiple restaurant support, and integrated payment systems. Includes both mobile app and restaurant dashboard.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500&h=300&fit=crop",
      technologies: ["Flutter", "Firebase", "Google Maps", "PayPal"],
      color: "neon-purple"
    },
    {
      id: 6,
      title: "Learning Management System",
      categories: ["web", "desktop"],
      description: "Online learning platform with course management, student progress tracking, and interactive assessments. Available as both web app and desktop application.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop",
      technologies: ["React", "Django", "PostgreSQL", "AWS"],
      color: "neon-green"
    },
    {
      id: 7,
      title: "Cross-Platform Business Suite",
      categories: ["desktop", "web", "mobile"],
      description: "Comprehensive business management suite that works seamlessly across desktop, web, and mobile platforms.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      technologies: ["React", "Electron", "React Native", "Node.js"],
      color: "neon-blue"
    },
    {
      id: 8,
      title: "Smart Home Control System",
      categories: ["mobile", "desktop"],
      description: "IoT-based smart home control system with mobile app for remote control and desktop application for advanced configuration.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop",
      technologies: ["React Native", "Electron", "MQTT", "Node.js"],
      color: "neon-green"
    }
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.categories.includes(selectedCategory))

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/4 w-48 h-48 border border-neon-blue rounded-full" />
        <div className="absolute bottom-20 right-1/4 w-32 h-32 border border-neon-purple rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-futura font-bold mb-6"
          >
            Our <span className="gradient-text">Portfolio</span>
          </motion.h2>
          
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto mb-8"
          />

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            Explore our diverse portfolio of successful projects that showcase our expertise across different technologies and industries.
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12 relative z-10"
        >
          {categories.map((category) => {
            const projectCount = category.id === 'all' 
              ? projects.length 
              : projects.filter(project => project.categories.includes(category.id)).length
            
            return (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedCategory(category.id)
                }}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 relative z-20 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg shadow-neon-blue/25'
                    : 'bg-dark-card text-gray-300 hover:text-neon-blue border border-dark-border hover:border-neon-blue/40'
                }`}
                style={{ position: 'relative', zIndex: 999 }}
              >
                <span>{category.name}</span>
                <span className="ml-2 px-2 py-1 bg-white/10 rounded-full text-xs">
                  {projectCount}
                </span>
              </motion.button>
            )
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="group cursor-pointer"
              >
                <div className="glass-effect rounded-2xl overflow-hidden border border-dark-border hover:border-neon-blue/40 transition-all duration-300">
                  {/* Project Image */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Category Badges */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      {project.categories.map((category, catIndex) => (
                        <div key={catIndex} className={`px-3 py-1 backdrop-blur-sm rounded-full border ${
                          project.color === 'neon-blue' ? 'bg-neon-blue/20 border-neon-blue/30' :
                          project.color === 'neon-purple' ? 'bg-neon-purple/20 border-neon-purple/30' :
                          project.color === 'neon-green' ? 'bg-neon-green/20 border-neon-green/30' :
                          'bg-gray-500/20 border-gray-500/30'
                        }`}>
                          <span className={`text-xs font-medium uppercase tracking-wide ${
                            project.color === 'neon-blue' ? 'text-neon-blue' :
                            project.color === 'neon-purple' ? 'text-neon-purple' :
                            project.color === 'neon-green' ? 'text-neon-green' : 'text-gray-400'
                          }`}>
                            {category}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-futura font-bold text-white mb-3 group-hover:text-neon-blue transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-dark-card text-gray-400 text-xs rounded border border-dark-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* View Project Button */}
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="flex items-center text-neon-blue font-semibold group-hover:text-neon-purple transition-colors duration-300"
                    >
                      View Project
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-effect p-8 rounded-2xl border border-neon-blue/20">
            <h3 className="text-2xl font-futura font-bold text-white mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with cutting-edge technology and innovative solutions.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 212, 255, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold rounded-lg transition-all duration-300"
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
