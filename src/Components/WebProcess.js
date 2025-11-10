"use client"
import React from 'react'
import Slider from "react-slick";  
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
function WebProcess() {
        const settingsProcess = {
        dots: false,
        infinite: true,
        slidesToShow: 4,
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
              Discovery
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Understanding your goals and requirements.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              2
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Design
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Creating wireframes and visual concepts
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              3
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Development
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Building with clean code and modern tech
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              4
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Delivery
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Testing, optimization and launch
            </p> 
          </div> 
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              1
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Discovery
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Understanding your goals and requirements.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              2
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Design
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Creating wireframes and visual concepts
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              3
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Development
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Building with clean code and modern tech
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              4
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Delivery
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Testing, optimization and launch
            </p> 
          </div> 
        </Slider>
    </div>
  )
}

export default WebProcess
