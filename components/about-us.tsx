"use client"

import Image from "next/image"
import { useState, useEffect, useRef } from "react"

// Animated counter component
function AnimatedCounter({
  end,
  suffix = "",
  duration = 2000,
}: {
  end: number
  suffix?: string
  duration?: number
}) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const startCount = 0

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.floor(easeOutQuart * (end - startCount) + startCount)

      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return (
    <div ref={counterRef} className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-900 mb-1">
      {count}
      {suffix}
    </div>
  )
}

export default function AboutUs() {
  return (
    <section className="relative" id="about">
      <div className="bg-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-light text-gray-900 leading-tight">
                  <span className="font-medium">We're developers</span>
                  <br />
                  building for developers
                </h2>

                <p className="text-lg text-gray-600 leading-relaxed">
                  We are an extension of your development team. Our passion lies in creating powerful digital
                  experiences that help startups, brands, and fellow developers bring their visions to life.
                </p>

                <p className="text-base text-gray-500 leading-relaxed">
                  From interactive web applications to cutting-edge digital solutions, we understand the challenges
                  developers face because we've been there. We combine technical expertise with creative vision to
                  deliver experiences that not only work flawlessly but inspire and engage.
                </p>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-semibold">✓</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Developer-First Approach</h3>
                  <p className="text-sm text-gray-500">Built by developers, for developers</p>
                </div>
              </div>
            </div>

            {/* Right Content - Images */}
            <div className="relative">
              {/* Main team image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/diverse-team.jpg"
                  alt="Our diverse team of developers and professionals"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full overflow-hidden shadow-lg">
                <Image
                  src="/images/3d-geometric-shape.jpg"
                  alt="3D geometric design element"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full overflow-hidden shadow-lg">
                <Image
                  src="/images/colorful-monstera-leaf.jpg"
                  alt="Colorful artistic element"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Stats or additional info */}
          <div className="mt-20 flex justify-center items-center gap-6 md:gap-12 lg:gap-16 flex-wrap">
            <div className="text-center">
              <AnimatedCounter end={50} suffix="+" />
              <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wide">Projects</div>
            </div>
            <div className="text-center">
              <AnimatedCounter end={100} suffix="%" />
              <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wide">Dev Focused</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-900 mb-1">24/7</div>
              <div className="text-xs md:text-sm text-gray-500 uppercase tracking-wide">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
