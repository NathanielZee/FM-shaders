"use client"
import { useState, useEffect } from "react"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
    // Close mobile menu after clicking
    setIsMobileMenuOpen(false)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 transition-all duration-300 ${
        isScrolled ? "bg-white/20 backdrop-blur-md border-b border-white/20" : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center">
        <div
          className={`font-bold text-2xl transition-colors duration-300 ${isScrolled ? "text-gray-900" : "text-white"}`}
        >
          FM
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-2">
        <button
          onClick={() => scrollToSection("about")}
          className={`text-xs font-light px-3 py-2 rounded-full transition-all duration-200 ${
            isScrolled
              ? "text-gray-700 hover:text-gray-900 hover:bg-gray-900/10"
              : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
        >
          About
        </button>
        <button
          onClick={() => scrollToSection("services")}
          className={`text-xs font-light px-3 py-2 rounded-full transition-all duration-200 ${
            isScrolled
              ? "text-gray-700 hover:text-gray-900 hover:bg-gray-900/10"
              : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
        >
          Services
        </button>
        <button
          onClick={() => scrollToSection("contact")}
          className={`text-xs font-light px-3 py-2 rounded-full transition-all duration-200 ${
            isScrolled
              ? "text-gray-700 hover:text-gray-900 hover:bg-gray-900/10"
              : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
        >
          Contact
        </button>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobileMenu}
        className={`md:hidden flex flex-col space-y-1 p-2 transition-colors duration-300 ${
          isScrolled ? "text-gray-900" : "text-white"
        }`}
      >
        <span className={`block w-5 h-0.5 transition-all duration-300 ${
          isScrolled ? "bg-gray-900" : "bg-white"
        } ${isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
        <span className={`block w-5 h-0.5 transition-all duration-300 ${
          isScrolled ? "bg-gray-900" : "bg-white"
        } ${isMobileMenuOpen ? "opacity-0" : ""}`}></span>
        <span className={`block w-5 h-0.5 transition-all duration-300 ${
          isScrolled ? "bg-gray-900" : "bg-white"
        } ${isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
      </button>

      {/* Desktop Login Button Group with Arrow */}
      <div className="hidden md:flex" id="gooey-btn" style={{ filter: "url(#gooey-filter)" }}>
        <div className="relative flex items-center group">
          <button className="absolute right-0 px-2.5 py-2 rounded-full bg-white text-black font-normal text-[10px] sm:text-xs transition-all duration-300 hover:bg-white/90 cursor-pointer h-8 flex items-center justify-center -translate-x-10 group-hover:-translate-x-19 z-0">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </button>
          <button className="px-6 py-2 rounded-full bg-white text-black font-normal text-[10px] sm:text-xs transition-all duration-300 hover:bg-white/90 cursor-pointer h-8 flex items-center z-10 whitespace-nowrap">
            Start a Project
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 transition-all duration-300 ${
        isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
      } ${isScrolled ? "bg-white/90 backdrop-blur-md" : "bg-black/80 backdrop-blur-md"}`}>
        <nav className="flex flex-col p-6 space-y-4">
          <button
            onClick={() => scrollToSection("about")}
            className={`text-left text-sm font-light py-2 transition-all duration-200 ${
              isScrolled
                ? "text-gray-700 hover:text-gray-900"
                : "text-white/80 hover:text-white"
            }`}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className={`text-left text-sm font-light py-2 transition-all duration-200 ${
              isScrolled
                ? "text-gray-700 hover:text-gray-900"
                : "text-white/80 hover:text-white"
            }`}
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className={`text-left text-sm font-light py-2 transition-all duration-200 ${
              isScrolled
                ? "text-gray-700 hover:text-gray-900"
                : "text-white/80 hover:text-white"
            }`}
          >
            Contact
          </button>
          
          {/* Mobile Start Project Button */}
          <button className="mt-4 px-6 py-3 rounded-full bg-white text-black font-normal text-sm transition-all duration-300 hover:bg-white/90 cursor-pointer flex items-center justify-center">
            Start a Project
          </button>
        </nav>
      </div>
    </header>
  )
}