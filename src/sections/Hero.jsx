import React, { useEffect } from 'react';
import heroimg from '../assets/hero.png';
import backgroundimage from '../assets/hero_bg.jpg'; // make sure path is correct
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Hero = () => {
    useEffect(() => {
        AOS.init({
            duration: 800,
            delay: 200,
            once: false,
        });
    }, []);

    return (
        // <div
        //   id="hero"
        //   className="w-full h-auto flex lg:flex-row flex-col
        //   justify-between items-center lg:px-[80px] px-[20px] lg:pt-[150px] pt-[120px]
        //   lg:pb-[80px] pb-[60px] lg:gap-[60px] gap-[40px] bg-cover bg-center"
        //   style={{ backgroundImage: `url(${backgroundimage})` }} // ✅ Correct syntax
        // >
        //   <div data-aos="fade-right" className="text-center lg:text-left max-w-xl">
        //     <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
        //       Welcome to Our Website
        //     </h1>
        //     <p className="text-white text-lg">
        //       Discover amazing things and experience a modern layout powered by Tailwind & AOS.
        //     </p>
        //   </div>
        //   <div data-aos="fade-left">
        //     <img src={heroimg} alt="Hero" className="w-full max-w-md" />
        //   </div>
        // </div>



        <div
            id="hero"
            className="w-full h-auto flex lg:flex-row flex-col justify-between items-center 
               lg:px-[80px] px-[20px] lg:pt-[150px] pt-[120px] 
               lg:pb-[80px] pb-[60px] lg:gap-[60px] gap-[40px] 
               bg-cover bg-center"
            style={{
                backgroundImage: `url(${backgroundimage})`,
            }}
        >
            <div className="lg:w-1/2 w-full flex flex-col gap-[20px] items-start justify-center">
                <h1 data-aos='zoom-in' data-aos-delay="50" className="text-themegreen uppercase text-sm font-poppins">
                    Seamless IT Services
                </h1>
                <h1 data-aos='zoom-in' data-aos-delay="100" className="text-white lg:text-[70px] text-[40px] capitalize font-poppins leading-[1.2em]">
                    Transforming Ideas into Digital Success
                </h1>
                <p data-aos='zoom-in' data-aos-delay="170" className="text-gray-300 text-md font-poppins">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nemo
                    voluptate minima quasi ratione, eaque quisquam possimus exercitationem?
                    Voluptates, labore pariatur!
                </p>
                <button data-aos='slide-up' data-aos-delay="200" className='bg-themegreen hover:bg-white hover:text-black
                py-4 px-6 text-black text-md  font-semibold mt-3 rounded-md'>Explore Solution</button>
            </div>
            <div className="lg:w-1/2 w-full flex justify-center items-center">
                <div data-aos='zoom-in' data-aos-delay="230" className="lg:w-[80%] w-full flex justify-center items-center px-5 pt-5 bg-themegreen bg-opacity-30 z-10 rounded-md">
                    <div data-aos="fade-left ">
                        <img src={heroimg} alt="Hero" className="w-full max-w-md" />
                    </div>
                </div>
            </div>

        </div>
    );
};
