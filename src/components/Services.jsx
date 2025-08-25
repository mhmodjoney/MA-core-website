import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { LanguageContext } from '../App'
import { translations } from '../translations'

const Services = () => {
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

  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: t.mobileDev,
      description: t.mobileDevDesc,
      color: 'neon-blue',
      features: [
        language === 'ar' ? 'تطبيقات iOS أصلية' : 'Native iOS Apps',
        language === 'ar' ? 'تطبيقات Android أصلية' : 'Native Android Apps',
        language === 'ar' ? 'تطبيقات متعددة المنصات' : 'Cross-platform Apps',
        language === 'ar' ? 'واجهات مستخدم متقدمة' : 'Advanced UI/UX',
      ]
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      title: t.webDev,
      description: t.webDevDesc,
      color: 'neon-purple',
      features: [
        language === 'ar' ? 'مواقع ويب متجاوبة' : 'Responsive Websites',
        language === 'ar' ? 'تطبيقات ويب حديثة' : 'Modern Web Apps',
        language === 'ar' ? 'تجارة إلكترونية' : 'E-commerce Solutions',
        language === 'ar' ? 'أنظمة إدارة المحتوى' : 'CMS Systems',
      ]
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: t.desktopDev,
      description: t.desktopDevDesc,
      color: 'neon-green',
      features: [
        language === 'ar' ? 'تطبيقات Windows' : 'Windows Applications',
        language === 'ar' ? 'تطبيقات macOS' : 'macOS Applications',
        language === 'ar' ? 'تطبيقات Linux' : 'Linux Applications',
        language === 'ar' ? 'حلول الأعمال' : 'Business Solutions',
      ]
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: t.erpSolutions,
      description: t.erpDesc,
      color: 'neon-blue',
      features: [
        language === 'ar' ? 'إدارة الموارد البشرية' : 'HR Management',
        language === 'ar' ? 'إدارة المخزون' : 'Inventory Management',
        language === 'ar' ? 'إدارة المبيعات' : 'Sales Management',
        language === 'ar' ? 'التقارير والتحليلات' : 'Reporting & Analytics',
      ]
    }
  ]

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-32 h-32 bg-neon-purple rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-neon-green rounded-full blur-3xl"></div>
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
            {t.servicesTitle}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            {t.servicesSubtitle}
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              <div className="bg-dark-card/50 backdrop-blur-sm rounded-xl p-6 border border-dark-border hover:border-neon-blue/40 transition-all duration-300 h-full">
                {/* Icon */}
                <div className={`w-16 h-16 bg-${service.color}/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`text-${service.color}`}>
                    {service.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-neon-blue transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className={`flex items-center text-sm text-gray-300 ${language === 'ar' ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
                      <svg className={`w-4 h-4 text-${service.color} flex-shrink-0 ${language === 'ar' ? 'ml-2' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
