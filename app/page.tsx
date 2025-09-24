"use client"

import Header from "@/components/header"
import HeroContent from "@/components/hero-content"
import PulsingCircle from "@/components/pulsing-circle"
import ShaderBackground from "@/components/shader-background"
import AboutUs from "@/components/about-us"
import ServicesSection from "@/components/services-section"
import FAQSection from "@/components/faq-section"
import ContactSection from "@/components/contact-section"
import LocationSection from "@/components/location-section"
import Footer from "@/components/footer"

export default function ShaderShowcase() {
  return (
    <>
      <ShaderBackground>
        <Header />
        <HeroContent />
        <PulsingCircle />
      </ShaderBackground>
      <div id="about">
        <AboutUs />
      </div>
      <div id="services">
        <ServicesSection />
      </div>
      <div id="faq">
        <FAQSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
      <LocationSection />
      <Footer />
    </>
  )
}
