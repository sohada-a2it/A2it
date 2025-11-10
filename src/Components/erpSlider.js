"use client";
import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CiSettings } from "react-icons/ci";
import { MdHealthAndSafety } from "react-icons/md";
import { FaOpencart } from "react-icons/fa";
import { MdConstruction } from "react-icons/md";

function erpSlider() {
      const settingserp = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1, 
    slidesToScroll: 1,
    autoplay: true,
    vertical: true,
    verticalSwiping: true,
    arrows: false,
  };
  return (
    <div className='container mx-auto py-10 w-[600px]'>
            <Slider {...settingserp}>
        {/* Slide 1 */}
        <div className="px-3 ">
          <div className="relative group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer p-6">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-400 to-indigo-500"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-blue-500 text-4xl group-hover:text-indigo-500 transition-colors duration-300">
                <CiSettings />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                Manufacturing
              </h3>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Shop floor control
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Quality management
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Supply chain integration
              </li>
            </ul>
            <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="px-3">
          <div className="relative group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer p-6">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-400 to-indigo-500"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-blue-500 text-4xl group-hover:text-indigo-500 transition-colors duration-300">
                <MdHealthAndSafety  />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                Healthcare
              </h3>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Patient management
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                HIPAA compliance
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Medical inventory
              </li>
            </ul>
            <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="px-3">
          <div className="relative group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer p-6">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-400 to-indigo-500"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-blue-500 text-4xl group-hover:text-indigo-500 transition-colors duration-300">
                <FaOpencart  />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                Retail
              </h3>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Omnichannel POS
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Inventory optimization
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Customer analytics
              </li>
            </ul>
            <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
          </div>
        </div>
        {/* Slide 4 */}
        <div className="px-3">
          <div className="relative group bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer p-6">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-blue-400 to-indigo-500"></div>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-blue-500 text-4xl group-hover:text-indigo-500 transition-colors duration-300">
                <MdConstruction  />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                Construction
              </h3>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Project costing
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Equipment tracking
              </li>
              <li className="flex items-center gap-3 text-gray-700 hover:text-indigo-500 transition-colors duration-300">
                <span className="w-3 h-3 bg-indigo-500 rounded-full flex-shrink-0 mt-1"></span>
                Subcontractor mgmt
              </li>
            </ul>
            <div className="absolute inset-0 bg-indigo-50 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
          </div>
        </div>
      </Slider>
    </div> 
  )
}

export default erpSlider
