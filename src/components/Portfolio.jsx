import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { LanguageContext } from '../App'
import { translations } from '../translations'

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { language } = React.useContext(LanguageContext)
  const t = translations[language]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  const categories = [
    { id: 'all', name: t.allProjects },
    { id: 'mobile', name: t.mobileApps },
    { id: 'web', name: t.webApps },
    { id: 'desktop', name: t.desktopApps },
    { id: 'erp', name: t.erpSolutions },
  ]

  const projects = [
    {
      id: 1,
      title: language === 'ar' ? 'تطبيق إدارة المبيعات' : 'Sales Management App',
      description: language === 'ar' ? 'تطبيق جوال متقدم لإدارة المبيعات مع تقارير تفصيلية وتحليلات متقدمة.' : 'Advanced mobile app for sales management with detailed reporting and analytics.',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
      categories: ['mobile', 'web'],
      color: 'neon-blue',
      technologies: ['React Native', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: language === 'ar' ? 'منصة التجارة الإلكترونية' : 'E-commerce Platform',
      description: language === 'ar' ? 'منصة تجارة إلكترونية شاملة مع نظام دفع متقدم وإدارة مخزون ذكية.' : 'Comprehensive e-commerce platform with advanced payment system and smart inventory management.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      categories: ['web'],
      color: 'neon-purple',
      technologies: ['React.js', 'Next.js', 'Stripe']
    },
    {
      id: 3,
      title: language === 'ar' ? 'نظام إدارة المستشفى' : 'Hospital Management System',
      description: language === 'ar' ? 'نظام شامل لإدارة المستشفيات مع جدولة المواعيد وإدارة المرضى.' : 'Comprehensive hospital management system with appointment scheduling and patient management.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80',
      categories: ['desktop', 'erp'],
      color: 'neon-green',
      technologies: ['Electron', 'SQLite', 'Node.js']
    },
    {
      id: 4,
      title: language === 'ar' ? 'تطبيق توصيل الطعام' : 'Food Delivery App',
      description: language === 'ar' ? 'تطبيق توصيل طعام مع نظام تتبع GPS وإدارة الطلبات في الوقت الفعلي.' : 'Food delivery app with GPS tracking and real-time order management.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1081&q=80',
      categories: ['mobile'],
      color: 'neon-blue',
      technologies: ['Flutter', 'Firebase', 'Google Maps']
    },
    {
      id: 5,
      title: language === 'ar' ? 'نظام إدارة المدرسة' : 'School Management System',
      description: language === 'ar' ? 'نظام إدارة مدرسي شامل مع إدارة الطلاب والمعلمين والدرجات.' : 'Comprehensive school management system with student, teacher, and grade management.',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1025&q=80',
      categories: ['web', 'erp'],
      color: 'neon-purple',
      technologies: ['Vue.js', 'Laravel', 'MySQL']
    },
    {
      id: 6,
      title: language === 'ar' ? 'تطبيق إدارة المهام' : 'Task Management App',
      description: language === 'ar' ? 'تطبيق إدارة مهام متقدم مع تعاون الفريق وتتبع التقدم.' : 'Advanced task management app with team collaboration and progress tracking.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80',
      categories: ['web', 'mobile'],
      color: 'neon-green',
      technologies: ['React.js', 'React Native', 'Supabase']
    },
    {
      id: 7,
      title: language === 'ar' ? 'نظام إدارة المخزون' : 'Inventory Management System',
      description: language === 'ar' ? 'نظام إدارة مخزون ذكي مع تنبيهات تلقائية وتقارير مفصلة.' : 'Smart inventory management system with automatic alerts and detailed reporting.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1026&q=80',
      categories: ['desktop', 'erp'],
      color: 'neon-blue',
      technologies: ['WPF', 'C#', 'SQL Server']
    },
    {
      id: 8,
      title: language === 'ar' ? 'منصة التعلم الإلكتروني' : 'E-learning Platform',
      description: language === 'ar' ? 'منصة تعلم إلكتروني مع دورات تفاعلية ونظام تقييم متقدم.' : 'E-learning platform with interactive courses and advanced assessment system.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80',
      categories: ['web'],
      color: 'neon-purple',
      technologies: ['Angular', 'Node.js', 'PostgreSQL']
    }
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.categories.includes(selectedCategory))

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-neon-green rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-neon-blue rounded-full blur-3xl"></div>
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
            className="text-4xl md:text-5xl font-futura font-bold text-white mb-6"
          >
            {t.portfolioTitle}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            {t.portfolioDescription}
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          variants={itemVariants}
          className={`flex flex-wrap justify-center gap-4 mb-12 relative z-10 ${language === 'ar' ? 'space-x-reverse' : ''}`}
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
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 relative z-20 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg shadow-neon-blue/25'
                    : 'bg-dark-card text-gray-300 hover:text-neon-blue border border-dark-border hover:border-neon-blue/40'
                }`}
                style={{ position: 'relative', zIndex: 999 }}
              >
                <span>{category.name}</span>
                <span className={`text-xs opacity-75 ${language === 'ar' ? 'mr-2' : 'ml-2'}`}>({projectCount})</span>
              </motion.button>
            )
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative"
            >
              <div className="bg-dark-card/50 backdrop-blur-sm rounded-xl overflow-hidden border border-dark-border hover:border-neon-blue/40 transition-all duration-300 h-full">
                {/* Project Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Category Badges */}
                  <div className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} flex flex-wrap gap-2`}>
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
                          {categories.find(cat => cat.id === category)?.name || category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-dark-border/50 text-gray-300 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View Project Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/25"
                  >
                    {t.viewProject}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-20"
        >
          <div className="bg-dark-card/50 backdrop-blur-sm rounded-2xl p-8 border border-neon-blue/20">
            <h3 className="text-3xl font-bold text-white mb-4">
              {t.readyToStart}
            </h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              {t.readyToStartDesc}
            </p>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-neon-blue/25"
            >
              {t.getStartedToday}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
