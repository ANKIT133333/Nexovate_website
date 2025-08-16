import React, { useEffect } from 'react';
import { FaLinkedinIn, FaPhoneVolume, FaFacebook, FaInstagram, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Footer = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-8">
          
          {/* Company Info */}
          <div data-aos="fade-up" data-aos-delay="100" className="space-y-4">
            <h3 className="text-2xl font-bold text-themegreen">Nexovate</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Driving digital transformation with excellence. We help businesses 
              achieve their goals through innovative technology solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-themegreen transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-themegreen transition-colors">
                <FaLinkedinIn size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-themegreen transition-colors">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-delay="200" className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-themegreen transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-themegreen transition-colors">About</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-themegreen transition-colors">Services</a></li>
              <li><a href="#portfolio" className="text-gray-300 hover:text-themegreen transition-colors">Portfolio</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-themegreen transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div data-aos="fade-up" data-aos-delay="300" className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-themegreen transition-colors">Web Development</a></li>
              <li><a href="#" className="text-gray-300 hover:text-themegreen transition-colors">Mobile Apps</a></li>
              <li><a href="#" className="text-gray-300 hover:text-themegreen transition-colors">Digital Marketing</a></li>
              <li><a href="#" className="text-gray-300 hover:text-themegreen transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="text-gray-300 hover:text-themegreen transition-colors">Consulting</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div data-aos="fade-up" data-aos-delay="400" className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaPhoneVolume className="text-themegreen" />
                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-themegreen" />
                <span className="text-gray-300 text-sm">info@nexovate.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-themegreen" />
                <span className="text-gray-300 text-sm">123 Business St, City, State 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-5 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Nexovate. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};
