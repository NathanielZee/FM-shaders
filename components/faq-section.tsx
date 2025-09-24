"use client"

import { useState } from "react"
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline"

const faqCategories = [
  { id: "general", name: "General", active: true },
  { id: "projects", name: "Projects", active: false },
  { id: "pricing", name: "Pricing", active: false },
  { id: "process", name: "Process", active: false },
  { id: "support", name: "Support", active: false },
]

const faqData = {
  general: [
    {
      question: "Do you work with startups?",
      answer:
        "We love working with startups and understand the unique challenges they face. We offer flexible pricing models and can work within startup budgets while delivering high-quality solutions that scale with your business.",
    },
    {
      question: "Can you handle both design and development?",
      answer:
        "Yes, we're a full-service team that handles everything from initial UI/UX design concepts to complete development and deployment. This integrated approach ensures consistency and faster delivery times.",
    },
    {
      question: "What technologies do you specialize in?",
      answer:
        "We specialize in modern web technologies including React, Next.js, TypeScript, Node.js, and various databases. We also work with design tools like Figma and have expertise in cloud platforms like Vercel and AWS.",
    },
    {
      question: "Do you provide ongoing support after launch?",
      answer:
        "Yes, we offer various support packages including bug fixes, feature updates, performance monitoring, and technical consultation to ensure your project continues to run smoothly.",
    },
  ],
  projects: [
    {
      question: "How long do projects typically take?",
      answer:
        "Project timelines vary based on complexity. Simple websites take 2-4 weeks, while complex web applications can take 8-16 weeks. We provide detailed timelines during our initial consultation.",
    },
    {
      question: "What's your project management approach?",
      answer:
        "We use agile methodology with regular check-ins, milestone reviews, and transparent communication. You'll have access to project updates and can provide feedback throughout the development process.",
    },
    {
      question: "Can you work with our existing codebase?",
      answer:
        "We're experienced in taking over existing projects, refactoring legacy code, and integrating new features into established systems while maintaining code quality and performance.",
    },
  ],
  pricing: [
    {
      question: "How do you structure your pricing?",
      answer:
        "We offer both fixed-price projects and hourly rates depending on the scope. For well-defined projects, we prefer fixed pricing to give you budget certainty. For ongoing work, we use competitive hourly rates.",
    },
    {
      question: "Do you require payment upfront?",
      answer:
        "We typically work with a 50% deposit to start, with the remainder due upon completion. For larger projects, we can arrange milestone-based payments to spread costs over the development timeline.",
    },
  ],
  process: [
    {
      question: "What's your development process?",
      answer:
        "We start with discovery and planning, move to design and prototyping, then development with regular testing. Finally, we handle deployment and provide post-launch support. You're involved at every stage.",
    },
    {
      question: "How do you ensure quality?",
      answer:
        "We use code reviews, automated testing, performance monitoring, and follow industry best practices. Every project goes through thorough QA testing before launch.",
    },
  ],
  support: [
    {
      question: "What kind of support do you provide?",
      answer:
        "We offer technical support, bug fixes, feature updates, performance optimization, and consultation. Support packages can be customized based on your specific needs and budget.",
    },
    {
      question: "How quickly do you respond to support requests?",
      answer:
        "For critical issues, we respond within 4 hours. For general support requests, we typically respond within 24 hours during business days.",
    },
  ],
}

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState("general")
  const [expandedItems, setExpandedItems] = useState<number[]>([0]) // First item expanded by default

  const toggleItem = (index: number) => {
    setExpandedItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId)
    setExpandedItems([]) // Reset expanded items when changing category
  }

  const currentFAQs = faqData[activeCategory as keyof typeof faqData] || []

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">FAQ</h2>
          <p className="text-lg text-gray-600">Your questions answered here.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-2">
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeCategory === category.id
                      ? "bg-gray-900 text-white"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h3 className="text-xl font-medium text-gray-900 flex items-center">
                <span className="w-2 h-2 bg-gray-900 rounded-full mr-3"></span>
                {faqCategories.find((cat) => cat.id === activeCategory)?.name} Questions
              </h3>
            </div>

            <div className="space-y-4">
              {currentFAQs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                  >
                    <span className="text-gray-900 font-medium">{faq.question}</span>
                    {expandedItems.includes(index) ? (
                      <ChevronUpIcon className="w-5 h-5 text-gray-500 flex-shrink-0 ml-4" />
                    ) : (
                      <ChevronDownIcon className="w-5 h-5 text-gray-500 flex-shrink-0 ml-4" />
                    )}
                  </button>

                  {expandedItems.includes(index) && (
                    <div className="px-6 pb-4 border-t border-gray-100">
                      <p className="text-gray-600 leading-relaxed pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
