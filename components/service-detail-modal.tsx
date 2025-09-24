"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, CheckCircle, ArrowRight } from "lucide-react"
import { useEffect } from "react"

interface ServiceDetailModalProps {
  isOpen: boolean
  onClose: () => void
  service: {
    id: string
    title: string
    icon: any
    description: string
    details: string
    color: string
  } | null
}

const serviceDetails = {
  "web-development": {
    process: ["Discovery & Planning", "Design & Prototyping", "Development & Testing", "Deployment & Launch"],
    benefits: [
      "Responsive design across all devices",
      "Fast loading times and SEO optimization",
      "Scalable architecture for future growth",
      "Modern security best practices",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  "ui-ux-design": {
    process: [
      "User Research & Analysis",
      "Wireframing & Information Architecture",
      "Visual Design & Prototyping",
      "User Testing & Iteration",
    ],
    benefits: [
      "Improved user engagement and satisfaction",
      "Higher conversion rates",
      "Reduced development costs",
      "Brand consistency across platforms",
    ],
    technologies: ["Figma", "Adobe Creative Suite", "Principle", "InVision", "Sketch"],
  },
  seo: {
    process: [
      "SEO Audit & Analysis",
      "Keyword Research & Strategy",
      "On-page & Technical Optimization",
      "Monitoring & Reporting",
    ],
    benefits: [
      "Increased organic traffic",
      "Better search engine rankings",
      "Improved website performance",
      "Higher ROI on marketing spend",
    ],
    technologies: ["Google Analytics", "Search Console", "SEMrush", "Ahrefs", "Screaming Frog"],
  },
  apis: {
    process: [
      "API Design & Documentation",
      "Development & Integration",
      "Testing & Security Implementation",
      "Deployment & Monitoring",
    ],
    benefits: [
      "Seamless data integration",
      "Improved system efficiency",
      "Enhanced user experiences",
      "Scalable architecture",
    ],
    technologies: ["REST APIs", "GraphQL", "Node.js", "Express", "MongoDB"],
  },
  support: {
    process: [
      "Initial System Assessment",
      "Monitoring Setup & Alerts",
      "Regular Maintenance & Updates",
      "Issue Resolution & Reporting",
    ],
    benefits: [
      "99.9% uptime guarantee",
      "Proactive issue prevention",
      "Regular security updates",
      "Dedicated support team",
    ],
    technologies: ["Monitoring Tools", "CI/CD Pipelines", "Cloud Infrastructure", "Security Scanning"],
  },
}

export default function ServiceDetailModal({ isOpen, onClose, service }: ServiceDetailModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!service) return null

  const details = serviceDetails[service.id as keyof typeof serviceDetails]
  const Icon = service.icon

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${service.color} p-8 text-white relative`}>
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{service.title}</h2>
                    <p className="text-white text-opacity-90 mt-2">{service.description}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Process */}
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">Our Process</h3>
                    <div className="space-y-4">
                      {details.process.map((step, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <div
                            className={`w-8 h-8 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-white font-semibold text-sm`}
                          >
                            {index + 1}
                          </div>
                          <span className="text-gray-700">{step}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">Key Benefits</h3>
                    <div className="space-y-4">
                      {details.benefits.map((benefit, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-3"
                        >
                          <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{benefit}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Technologies We Use</h3>
                  <div className="flex flex-wrap gap-3">
                    {details.technologies.map((tech, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                  <motion.button
                    className={`px-8 py-4 bg-gradient-to-r ${service.color} text-white rounded-xl font-semibold flex items-center space-x-2 mx-auto hover:shadow-lg transition-shadow`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>Get Started with {service.title}</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
