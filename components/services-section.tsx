"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Code, Palette, Search, Zap, Headphones } from "lucide-react"
import ServiceDetailModal from "./service-detail-modal"

const services = [
  {
    id: "web-development",
    title: "Web Development",
    icon: Code,
    description: "Full-stack web applications built with modern technologies and best practices.",
    details: "We create responsive, scalable web applications using React, Next.js, and cutting-edge frameworks.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    icon: Palette,
    description: "User-centered design that creates intuitive and engaging digital experiences.",
    details:
      "Our design process focuses on user research, wireframing, prototyping, and creating beautiful interfaces.",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "seo",
    title: "SEO",
    icon: Search,
    description: "Search engine optimization to improve your visibility and organic traffic.",
    details:
      "We optimize your website for search engines with technical SEO, content strategy, and performance improvements.",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "apis",
    title: "APIs",
    icon: Zap,
    description: "Custom API development and third-party integrations for seamless connectivity.",
    details: "We build robust APIs and integrate with external services to power your applications.",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "support",
    title: "Support",
    icon: Headphones,
    description: "24/7 technical support and maintenance to keep your systems running smoothly.",
    details: "Our support team provides ongoing maintenance, updates, and technical assistance.",
    color: "from-indigo-500 to-purple-500",
  },
]

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<string | null>("ui-ux-design")
  const [hoveredService, setHoveredService] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalService, setModalService] = useState<(typeof services)[0] | null>(null)

  const selectedServiceData = services.find((service) => service.id === selectedService)

  const openModal = (service: (typeof services)[0]) => {
    setModalService(service)
    setIsModalOpen(true)
  }

  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left side - Services list */}
          <div>
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">OUR SERVICES</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-12 leading-tight">
              What <span className="text-emerald-500 font-medium">Services</span>
              <br />
              We're Offering
            </h2>

            <div className="space-y-1">
              {services.map((service, index) => {
                const Icon = service.icon
                const isSelected = selectedService === service.id
                const isHovered = hoveredService === service.id

                return (
                  <motion.div
                    key={service.id}
                    className={`group cursor-pointer border-b border-gray-100 py-6 px-4 rounded-lg transition-all duration-300 ${
                      isSelected ? "bg-gray-50" : "hover:bg-gray-50"
                    }`}
                    onClick={() => setSelectedService(service.id)}
                    onMouseEnter={() => setHoveredService(service.id)}
                    onMouseLeave={() => setHoveredService(null)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${service.color} bg-opacity-10`}>
                          <Icon className={`w-5 h-5 text-gray-700`} />
                        </div>
                        <div>
                          <h3
                            className={`text-xl font-medium transition-colors duration-300 ${
                              isSelected ? "text-emerald-600" : "text-gray-900 group-hover:text-emerald-600"
                            }`}
                          >
                            {service.title}
                          </h3>
                          {isSelected && (
                            <motion.p
                              className="text-sm text-gray-600 mt-1"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                            >
                              {service.details}
                            </motion.p>
                          )}
                        </div>
                      </div>

                      <motion.div
                        animate={{
                          x: isHovered || isSelected ? 5 : 0,
                          opacity: isHovered || isSelected ? 1 : 0.5,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                      </motion.div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Right side - Service visualization */}
          <div className="lg:pl-8 lg:pt-32">
            <AnimatePresence mode="wait">
              {selectedServiceData && (
                <motion.div
                  key={selectedServiceData.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className="text-center">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${selectedServiceData.color} mb-6`}>
                      <selectedServiceData.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-semibold text-gray-900 mb-4">{selectedServiceData.title}</h3>

                    <p className="text-gray-600 mb-6 leading-relaxed">{selectedServiceData.description}</p>

                    {/* Visual representation */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div
                          className={`h-16 rounded-lg bg-gradient-to-r ${selectedServiceData.color} opacity-20`}
                        ></div>
                        <div className="h-16 rounded-lg bg-gray-100"></div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="h-8 rounded bg-gray-100"></div>
                        <div className={`h-8 rounded bg-gradient-to-r ${selectedServiceData.color} opacity-30`}></div>
                        <div className="h-8 rounded bg-gray-100"></div>
                      </div>
                    </div>

                    <motion.button
                      className="mt-6 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center space-x-2 mx-auto"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => selectedServiceData && openModal(selectedServiceData)}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      {/* Modal component */}
      <ServiceDetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} service={modalService} />
    </section>
  )
}
