import React, { useEffect } from 'react';
import BackgroundImages from '../assets/hero_bg.jpg';
import { projects } from '../export';
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Portfolio = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);

  return (
    <div id="portfolio" className='w-full h-auto flex flex-col items-center 
    justify-center lg:px-[80px] px-[20px] lg:py-[80px]py-[60px] gap-[20px] 
    bg-cover bg-center' style={{ backgroundImage: `url(${BackgroundImages})` }} data-aos='zoom-in' data-aos-delay='50'>

      <h1 data-aos="zoom-in" data-aos-delay="50" className="text-themegreen uppercase text-sm font-poppins mt-4">
        OUR Portfolio
      </h1>

      <h1
        data-aos="fade-up"
        data-aos-delay="150"
        className="text-white lg:text-[45px] text-[30px] capitalize leading-[1.2em] font-poppins lg:w-[50%] w-full text-center"
      >
        Driving Digital Transformation with Excellence

      </h1>

      <p
        dat-aos="zoom-in"
        data-aos-delay="150"
        className='text-gray-300 text-md font-poppins lg:w-[60%] w-full text-center'
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, totam, cumque temporibus optio iure nobis voluptate veritatis maxime repellat.
      </p>


      <div className='grid lg:grid-cols-2 grid-cols-1 gap-10 mt-8 justify-center items-start'>
        {projects.map((project, index) => (
          <div key={index} className='flex flex-col justify-center items-start'>
            <img src={project.img} alt="" className='w-full bg-cover bg-center' />
            <div className='w-full bg-gray-600 p-6 flex flex-col justify-center items-start gap-4'>
              <h1 className='text-white lg:text-[25px] text-[25px] capitalize
              leading-[1.2rem] font-poppins text-left'>{project.title}</h1>
              <p className='text-gray-300 font-poppins text-sm text-left'>{project.para}</p>
              <button className='text-themegreen hover-text-white text-sm font-semibold mt-5'>View More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};