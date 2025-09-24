import { notFound } from "next/navigation"
import { ArrowLeft, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Code, Palette, Search, Zap, Headphones } from "lucide-react"

const services = {
  "web-development": {
    title: "Web Development",
    icon: Code,
    description: "Full-stack web applications built with modern technologies and best practices.",
    longDescription:
      "We specialize in creating modern, responsive web applications that deliver exceptional user experiences. Our development process combines cutting-edge technologies with proven methodologies to build scalable, secure, and performant applications.",
    color: "from-blue-500 to-cyan-500",
    process: [
      {
        title: "Discovery & Planning",
        description:
          "We start by understanding your business goals, target audience, and technical requirements to create a comprehensive project roadmap.",
      },
      {
        title: "Design & Prototyping",
        description:
          "Our team creates wireframes and interactive prototypes to visualize the user experience before development begins.",
      },
      {
        title: "Development & Testing",
        description:
          "We build your application using modern frameworks and conduct thorough testing to ensure quality and performance.",
      },
      {
        title: "Deployment & Launch",
        description:
          "We deploy your application to production environments and provide ongoing support for a smooth launch.",
      },
    ],
    benefits: [
      "Responsive design that works on all devices",
      "Fast loading times and SEO optimization",
      "Scalable architecture for future growth",
      "Modern security best practices",
      "Clean, maintainable code",
      "Comprehensive documentation",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  "ui-ux-design": {
    title: "UI/UX Design",
    icon: Palette,
    description: "User-centered design that creates intuitive and engaging digital experiences.",
    longDescription:
      "Our design philosophy centers around creating meaningful connections between users and digital products. We combine aesthetic excellence with functional design to deliver interfaces that are both beautiful and highly usable.",
    color: "from-purple-500 to-pink-500",
    process: [
      {
        title: "User Research & Analysis",
        description:
          "We conduct user interviews, surveys, and competitive analysis to understand your audience and market landscape.",
      },
      {
        title: "Wireframing & Information Architecture",
        description:
          "We create detailed wireframes and organize content structure to optimize user flow and navigation.",
      },
      {
        title: "Visual Design & Prototyping",
        description:
          "Our designers craft beautiful interfaces and create interactive prototypes for user testing and feedback.",
      },
      {
        title: "User Testing & Iteration",
        description: "We test designs with real users and iterate based on feedback to ensure optimal user experience.",
      },
    ],
    benefits: [
      "Improved user engagement and satisfaction",
      "Higher conversion rates and user retention",
      "Reduced development costs through proper planning",
      "Brand consistency across all platforms",
      "Accessibility compliance",
      "Data-driven design decisions",
    ],
    technologies: ["Figma", "Adobe Creative Suite", "Principle", "InVision", "Sketch", "Miro"],
  },
  seo: {
    title: "SEO",
    icon: Search,
    description: "Search engine optimization to improve your visibility and organic traffic.",
    longDescription:
      "Our comprehensive SEO approach combines technical optimization, content strategy, and performance improvements to boost your search engine rankings and drive qualified organic traffic to your website.",
    color: "from-green-500 to-emerald-500",
    process: [
      {
        title: "SEO Audit & Analysis",
        description:
          "We perform a comprehensive audit of your current SEO performance and identify opportunities for improvement.",
      },
      {
        title: "Keyword Research & Strategy",
        description:
          "Our team researches relevant keywords and develops a content strategy to target your ideal audience.",
      },
      {
        title: "On-page & Technical Optimization",
        description:
          "We optimize your website structure, content, and technical elements to improve search engine visibility.",
      },
      {
        title: "Monitoring & Reporting",
        description:
          "We continuously monitor your SEO performance and provide detailed reports on progress and results.",
      },
    ],
    benefits: [
      "Increased organic traffic and visibility",
      "Better search engine rankings",
      "Improved website performance and speed",
      "Higher ROI compared to paid advertising",
      "Long-term sustainable growth",
      "Enhanced user experience",
    ],
    technologies: ["Google Analytics", "Search Console", "SEMrush", "Ahrefs", "Screaming Frog", "GTMetrix"],
  },
  apis: {
    title: "APIs",
    icon: Zap,
    description: "Custom API development and third-party integrations for seamless connectivity.",
    longDescription:
      "We build robust, scalable APIs and integrate with external services to create seamless data flow between systems. Our API solutions enable your applications to communicate effectively and scale efficiently.",
    color: "from-orange-500 to-red-500",
    process: [
      {
        title: "API Design & Documentation",
        description:
          "We design RESTful or GraphQL APIs with comprehensive documentation and clear endpoint specifications.",
      },
      {
        title: "Development & Integration",
        description:
          "Our developers build secure, efficient APIs and integrate them with your existing systems and third-party services.",
      },
      {
        title: "Testing & Security Implementation",
        description:
          "We conduct thorough testing and implement security measures including authentication, authorization, and data validation.",
      },
      {
        title: "Deployment & Monitoring",
        description:
          "We deploy APIs to production environments and set up monitoring systems for performance and reliability tracking.",
      },
    ],
    benefits: [
      "Seamless data integration between systems",
      "Improved system efficiency and performance",
      "Enhanced user experiences through connectivity",
      "Scalable architecture for future growth",
      "Secure data transmission and storage",
      "Reduced development time for future features",
    ],
    technologies: ["REST APIs", "GraphQL", "Node.js", "Express", "MongoDB", "Redis"],
  },
  support: {
    title: "Support",
    icon: Headphones,
    description: "24/7 technical support and maintenance to keep your systems running smoothly.",
    longDescription:
      "Our comprehensive support services ensure your digital products remain secure, up-to-date, and performing optimally. We provide proactive monitoring, regular maintenance, and rapid issue resolution.",
    color: "from-indigo-500 to-purple-500",
    process: [
      {
        title: "Initial System Assessment",
        description:
          "We evaluate your current systems and infrastructure to identify potential issues and optimization opportunities.",
      },
      {
        title: "Monitoring Setup & Alerts",
        description:
          "We implement comprehensive monitoring systems with automated alerts for proactive issue detection.",
      },
      {
        title: "Regular Maintenance & Updates",
        description: "Our team performs regular system maintenance, security updates, and performance optimizations.",
      },
      {
        title: "Issue Resolution & Reporting",
        description:
          "We provide rapid issue resolution and detailed reporting on system performance and maintenance activities.",
      },
    ],
    benefits: [
      "99.9% uptime guarantee with SLA",
      "Proactive issue prevention and monitoring",
      "Regular security updates and patches",
      "Dedicated support team available 24/7",
      "Performance optimization and scaling",
      "Detailed reporting and analytics",
    ],
    technologies: [
      "Monitoring Tools",
      "CI/CD Pipelines",
      "Cloud Infrastructure",
      "Security Scanning",
      "Backup Systems",
    ],
  },
}

export async function generateStaticParams() {
  return Object.keys(services).map((service) => ({
    service: service,
  }))
}

export default function ServiceDetailPage({ params }: { params: { service: string } }) {
  const serviceData = services[params.service as keyof typeof services]

  if (!serviceData) {
    notFound()
  }

  const Icon = serviceData.icon

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className={`bg-gradient-to-r ${serviceData.color} text-white py-20 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-4xl mx-auto">
          <Link
            href="/#services"
            className="inline-flex items-center space-x-2 text-white text-opacity-80 hover:text-opacity-100 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
          </Link>

          <div className="flex items-center space-x-6 mb-6">
            <div className="p-4 bg-white bg-opacity-20 rounded-2xl">
              <Icon className="w-12 h-12" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">{serviceData.title}</h1>
              <p className="text-xl text-white text-opacity-90">{serviceData.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Overview */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Overview</h2>
            <p className="text-lg text-gray-600 leading-relaxed">{serviceData.longDescription}</p>
          </div>

          {/* Process */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {serviceData.process.map((step, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <div className="flex items-center space-x-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-r ${serviceData.color} flex items-center justify-center text-white font-bold`}
                    >
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {serviceData.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Technologies & Tools</h2>
            <div className="flex flex-wrap gap-3">
              {serviceData.technologies.map((tech, index) => (
                <span key={index} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h2>
            <p className="text-gray-600 mb-6">
              Let's discuss how our {serviceData.title.toLowerCase()} services can help your business grow.
            </p>
            <button
              className={`px-8 py-4 bg-gradient-to-r ${serviceData.color} text-white rounded-xl font-semibold inline-flex items-center space-x-2 hover:shadow-lg transition-shadow`}
            >
              <span>Contact Us Today</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
