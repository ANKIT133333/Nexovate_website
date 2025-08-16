import React, { useEffect } from 'react';
import { reviews } from '../export'
import { FaStar } from 'react-icons/fa6'
import AOS from 'aos';
import 'aos/dist/aos.css';

export const Reviews = () => {

  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 200,
      once: false,
    });
  }, []);

  return (
    <div id='testimonials' className='w-full h-auto flex flex-col items-center 
    justify-center lg:px-[80px] px-[20px] lg:py-[80px] py-[60px] gap-[20px]'>
      <h1  data-aos='zoom-in' data-aos-delay="50"  className='text-themegreen text-sm font-poppins'>Client Voice</h1>
      <h1   data-aos='zoom-in' data-aos-delay="100"  className='text-black lg:text-[45px] text-[30px] capitalize leading-[1.2em]
      font-poppins lg:w-[50%] w-full text-center'>Stories of success from our clients</h1>
      <p  data-aos='zoom-in' data-aos-delay="150"  className='text-gray-500 text-md font-poppins lg:w-[60%] w-full
      text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Veniam hic voluptas nesciunt repellat quos sequi vel, neque impedit ut
      </p>

      <div  data-aos='slide-up' data-aos-delay="200"  className="w-full grid lg:grid-cols-4 grid-cols-2 justify-center  lg:gap-6 gap-3 mt-6">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="w-full h-auto flex flex-col items-center justify-start bg-grap-100 hover:bg-grap-100 p-6 gap-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            {/* Reviewer Avatar */}
            <img
              src={review.image || '../assets/about.jpg'}
              alt={review.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-themegreen"
            />

            {/* Rating */}
            <div className="flex items-center">
              <button className="flex items-center gap-1 bg-gray-100 py-2 px-4 rounded-full shadow-sm">
                {review.rating}
                <FaStar className="text-yellow-500" />
              </button>
            </div>

            {/* About text */}
            <p className="text-gray-600 text-sm text-center font-poppins leading-relaxed italic">
              &ldquo;{review.about}&rdquo;
            </p>


            {/* Name & Role */}
            <div className="text-center">
              <h1 className="text-themegreen text-lg font-semibold capitalize">{review.name}</h1>
              <h2 className="text-gray-500 text-sm capitalize">{review.role}</h2>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};