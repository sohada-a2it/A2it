"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function AmazonSlider4() {
  const settingsProcess = {
    dots: true, // keep dots enabled at the end
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    arrows: false,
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
            Consultation
          </h3>
          <p className="text-gray-600 mt-2 w-56">
            We analyze your business goals.
          </p>
        </div>

        {/* Step 2 */}
        <div className="relative flex flex-col items-center text-center p-6 z-10">
          <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
            2
          </div>
          <h3 className="text-xl font-semibold text-blue-600 mt-4">Audit</h3>
          <p className="text-gray-600 mt-2 w-56">
            Deep review of your Vendor account.
          </p>
        </div>

        {/* Step 3 */}
        <div className="relative flex flex-col items-center text-center p-6 z-10">
          <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
            3
          </div>
          <h3 className="text-xl font-semibold text-blue-600 mt-4">Strategy</h3>
          <p className="text-gray-600 mt-2 w-56">
            Tailored marketing roadmap.
          </p>
        </div>

        {/* Step 4 */}
        <div className="relative flex flex-col items-center text-center p-6 z-10">
          <div className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mx-auto">
            4
          </div>
          <h3 className="text-xl font-semibold text-blue-600 mt-4">Execution</h3>
          <p className="text-gray-600 mt-2 w-56">
            Campaign launch & optimization.
          </p>
        </div> 
 
      </Slider>
    </div>
  );
}

export default AmazonSlider4;
