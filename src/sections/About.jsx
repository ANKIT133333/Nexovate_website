import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import aboutImage from '../assets/about.jpg';

export const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 100,
      once: true, // Animate only once when scrolled into view
    });
  }, []);

  return (
    <section
      id="about"
      className="w-full h-auto flex flex-col items-center justify-between 
                 lg:px-[80px] px-[20px] lg:py-[80px] py-[60px] gap-[60px] bg-white"
    >
      {/* Top Section */}
      <div
        className="w-full flex flex-col lg:flex-row items-center justify-between gap-[60px]"
      >
        {/* Text Content */}
        <div
          className="lg:w-[60%] w-full flex flex-col justify-center items-start gap-[16px]"
          data-aos="fade-right"
        >
          <span className="text-themegreen uppercase tracking-wider text-sm font-semibold">
            Who We Are
          </span>
          <h2 className="text-black lg:text-[45px] text-[30px] font-poppins font-bold leading-tight">
            Delivering Excellence in IT Solutions
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We are passionate about providing innovative IT solutions that empower businesses to
            thrive in the digital world. From cutting-edge software to robust IT infrastructure, our
            expertise ensures your success in every project.
          </p>
          <button className="bg-themegreen hover:bg-black hover:text-white py-4 px-8 
                             text-black font-semibold rounded-md transition-all duration-300 shadow-md">
            LEARN MORE
          </button>
        </div>

        {/* Image */}
        <div
          className="lg:w-[40%] w-full flex justify-center items-center"
          data-aos="fade-left"
        >
          <img
            src={aboutImage}
            alt="About Us"
            className="w-full max-w-[500px] rounded-xl shadow-lg object-cover 
                       hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>

      {/* Expertise Section */}
      <div
        className="lg:w-[70%] w-full flex flex-col items-center justify-center gap-6 text-center"
        data-aos="fade-up"
      >
        <h3 className="text-black text-[32px] font-bold text-left">
          Our Expertise
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed">
          Our team of seasoned professionals specializes in delivering custom IT solutions,
          cloud services, and cybersecurity strategies that ensure your business stays ahead.
          With years of experience across industries, we are your trusted technology partner.
        </p>
      </div>
    </section>
  );
};
