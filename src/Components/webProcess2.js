"use client"
import React from 'react'
import Slider from "react-slick";  
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
function WebProcess2() {
        const settingsProcess = {
        dots: false,
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 2000, 
            arrows: false, 
      dots: true ,
      };
  return (
    <div>
      <Slider {...settingsProcess}>
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              1
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Discover
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Research & understand user needs and business goals
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              2
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Define
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Synthesize findings and establish design direction
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              3
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Ideate
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Brainstorm and explore creative solutions
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              4
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Prototype
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Create interactive models of proposed solutions
            </p> 
          </div> 
          {/* Step 5 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              5
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Test
            </h3>
            <p className="text-gray-600 mt-2 w-56">
             Validate designs with real users and iterate
            </p> 
          </div>  
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              1
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Discover
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Research & understand user needs and business goals
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              2
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Define
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Synthesize findings and establish design direction
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              3
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Ideate
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Brainstorm and explore creative solutions
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              4
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Prototype
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Create interactive models of proposed solutions
            </p> 
          </div> 
          {/* Step 5 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              5
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Test
            </h3>
            <p className="text-gray-600 mt-2 w-56">
             Validate designs with real users and iterate
            </p> 
          </div>  
        </Slider>
    </div>
  )
}

export default WebProcess2
