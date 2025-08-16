import React, { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import logo1 from '../assets/logo1.png';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src={logo1}
              alt="Nexovate"
              className="h-5 w-auto"
            />
            <span className="ml-8 text-2xl font-bold text-white">Nexovate</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-themegreen transition-colors font-medium">
              Home
            </a>
            <a href="#about" className="text-white hover:text-themegreen transition-colors font-medium">
              About
            </a>
            <a href="#services" className="text-white hover:text-themegreen transition-colors font-medium">
              Services
            </a>
            <a href="#portfolio" className="text-white hover:text-themegreen transition-colors font-medium">
              Portfolio
            </a>
            <a href="#testimonials" className="text-white hover:text-themegreen transition-colors font-medium">
              Reviews
            </a>
            <a href="#contact" className="text-white hover:text-themegreen transition-colors font-medium">
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button className="bg-themegreen text-white px-6 py-3 rounded-lg font-semibold hover:bg-themegreen/80 transition-colors">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-white text-2xl"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-gray-900/95 backdrop-blur-sm">
            <nav className="flex flex-col space-y-4 py-6">
              <a
                href="#home"
                onClick={closeMenu}
                className="text-white hover:text-themegreen transition-colors font-medium px-4 py-2"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={closeMenu}
                className="text-white hover:text-themegreen transition-colors font-medium px-4 py-2"
              >
                About
              </a>
              <a
                href="#services"
                onClick={closeMenu}
                className="text-white hover:text-themegreen transition-colors font-medium px-4 py-2"
              >
                Services
              </a>
              <a
                href="#portfolio"
                onClick={closeMenu}
                className="text-white hover:text-themegreen transition-colors font-medium px-4 py-2"
              >
                Portfolio
              </a>
              <a
                href="#testimonials"
                onClick={closeMenu}
                className="text-white hover:text-themegreen transition-colors font-medium px-4 py-2"
              >
                Reviews
              </a>
              <a
                href="#contact"
                onClick={closeMenu}
                className="text-white hover:text-themegreen transition-colors font-medium px-4 py-2"
              >
                Contact
              </a>
              <div className="px-4 pt-4">
                <button className="w-full bg-themegreen text-white px-6 py-3 rounded-lg font-semibold hover:bg-themegreen/80 transition-colors">
                  Get Started
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}