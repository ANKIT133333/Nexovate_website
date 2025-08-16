import React, { useEffect } from 'react';
import backgroundImage from '../assets/hero_bg.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Cta = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);

  return (
    <div
      id="contact"
      className="w-full h-auto flex flex-col items-center justify-center mt-1 lg:px-[80px] px-[20px] lg:py-[80px] py-[40px] gap-[20px] bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <h1 data-aos="zoom-in" data-aos-delay="50" className=" text-themegreen uppercase text-sm font-poppins">
        Ready to get started?
      </h1>
      <h1  data-aos="zoom-in" data-aos-delay="100" className='text-white lg:text-[45px] text-[30px] capitalize leading-[1.2rem]
      font-poppins lg:w-[50%] w-full text-center'>Lets Elevate your business</h1>
      <p  data-aos="zoom-in" data-aos-delay="150" className='text-gray-300 text-md font-poppins lg:w-[60%] w-full text-center'>Sint, quo quod laboriosam eligendi nisi minus enim praesentium amet ipsum, optio distinctio? Quo quibusdam quasi impedit, rem quidem ipsum perferendis quas?</p>


      <div data-aos="slide-up" data-aos-delay="150"id='two buttons' className='flex lg:flex-row flex-col justify-center items-center  lg:gap-5 gap-1 mt-5'>
        <button className='bg-themegreen hover:bg-white hover:text-black py-4 px-6 text-black text-md font-semibold mt-5
      rounded-md'>Contact Us</button>

        <button className='bg-themegreen hover:bg-white hover:text-black py-4 px-6 text-black text-md font-semibold mt-5
      rounded-md'>Reach Me</button>
      </div>
    </div>
  );
};
