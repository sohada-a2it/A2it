"use client"
import React from 'react'
import Slider from "react-slick"; 
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css"; 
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
function eBaySlider() {
  return (
    <div>
      <div className="relative max-w-6xl mx-auto">
        {/* Line between steps (only for large screen, below slider) */}
        <div className="hidden lg:block absolute top-1/4 left-0 w-full h-[2px] bg-blue-200 -translate-y-1/2 z-0"></div>

        {/* Slider Section */}
        <Slider {...settingsProcess}>
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              1
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
             Account Setup
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Seller registration and store configuration
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              2
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Product Listing
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Optimized listing creation and inventory setup
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              3
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Launch & Promote
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Store activation and marketing campaigns
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              4
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Scale & Grow
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Performance analysis and expansion strategies
            </p> 
          </div>    
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              1
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
             Account Setup
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Seller registration and store configuration
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              2
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Product Listing
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Optimized listing creation and inventory setup
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              3
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Launch & Promote
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Store activation and marketing campaigns
            </p>
          </div>

          {/* Step 4 */}
          <div className="relative flex flex-col items-center text-center p-6 z-10">
            <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
              4
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mt-4">
              Scale & Grow
            </h3>
            <p className="text-gray-600 mt-2 w-56">
              Performance analysis and expansion strategies
            </p> 
          </div>    
        </Slider>
      </div>
    </div>
  )
}

export default eBaySlider
