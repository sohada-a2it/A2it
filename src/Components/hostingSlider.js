"use client"
import React, { useState } from "react";
import Slider from "react-slick";
import { TbWorld } from "react-icons/tb";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CiCloud } from "react-icons/ci";
import { HiServerStack } from "react-icons/hi2";
import { FaIoxhost } from "react-icons/fa";
import { IoShieldOutline } from "react-icons/io5";
import { SiAwssecretsmanager } from "react-icons/si";


const ServicesSlider = () => {
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);

  const services = [
    { icon:<TbWorld />,
        title: "Web Hosting",
        description: "A2IT Web Hosting Services: Reliable, Secure, and Scalable Solutions for Your Online Presence In the digital age, establishing a robust online presence is paramount for businesses and individuals alike. Central to this presence is reliable web hosting. At A2IT, we offer a comprehensive suite of web hosting services tailored to meet the diverse needs of our clients.",
        gradient: "from-blue-500 to-purple-500",
        hover: "text-blue-600",
    }, 
    { 
      icon:<CiCloud />,
      title: "Cloud Hosting",
      description: "A2IT Cloud Hosting Services: Empowering Your Digital Transformation In today's fast-paced digital landscape, businesses require robust, scalable, and secure hosting solutions to support their online operations. A2IT's Cloud Hosting Services offer a cutting-edge infrastructure designed to meet the diverse needs of modern enterprises.",
      gradient: "from-green-400 to-teal-500",
      hover: "text-green-600",
    },
    {
      icon:<HiServerStack  />,
      title: "Dedicated Servers",
      description: "A2IT Dedicated Server Hosting: Unmatched Performance and Control for Your Business In the ever-evolving digital landscape, businesses require robust and reliable hosting solutions to ensure their online presence remains uninterrupted. A2IT's Dedicated Server Hosting offers a premium service designed to meet the needs of enterprises seeking unparalleled performance, security, and control.",
      gradient: "from-pink-500 to-red-500",
      hover: "text-pink-600",
    },
    {
        icon:<FaIoxhost   />,
        title: "VPS Hosting",
        description: "A2IT VPS Hosting: Empowering Your Business with Scalable and Secure Solutions In the ever-evolving digital landscape, businesses require robust and reliable hosting solutions to ensure seamless online operations. A2IT's Virtual Private Server (VPS) hosting services offer a perfect blend of performance, flexibility, and security, catering to businesses of all sizes.",
        gradient: "from-pink-500 to-red-500",
        hover: "text-pink-600",
    },
    {
        icon:<IoShieldOutline    />,
        title: "Managed Hosting",
        description: "A2IT Managed Hosting Servers: Comprehensive Solutions for Modern Businesses In today's digital-first world, businesses require robust, secure, and efficient hosting solutions to ensure seamless online operations. A2IT's Managed Hosting Servers offer a comprehensive suite of services designed to meet the diverse needs of modern enterprises.",
        gradient: "from-indigo-500 to-blue-500",
        hover: "text-indigo-600",
    }, 
    {
        icon:<SiAwssecretsmanager     />,
      title: "Domain Management",
      description: "A2IT Domain Management Servers: Streamlining Your Online Presence In the digital age, your domain name is more than just an address—it's the cornerstone of your online identity. Efficient domain management ensures that your website remains accessible, secure, and aligned with your business objectives.",
      gradient: "from-purple-500 to-pink-500",
      hover: "text-purple-600",
    },
  ];

  return (
    <div className="container mx-auto py-12">
      {/* Main Slider */}
      <Slider asNavFor={nav2} ref={(slider1) => setNav1(slider1)} arrows={false}>
        {services.map((service, index) => (
          <div key={index} className="px-4 py-4">
            <div className="bg-gradient-to-tr from-white via-gray-50 to-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition-transform duration-500 hover:-translate-y-2 hover:shadow-xl min-h-[15rem]">
              <div
                className={`w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br ${service.gradient} text-white text-3xl mb-3 transition-transform duration-500 hover:scale-110 hover:rotate-3 shadow-md`}
              >
               {service.icon}
              </div>
              <h3 className={`text-lg font-semibold mb-2 transition-colors duration-300 hover:${service.hover}`}>
                {service.title}
              </h3>
              <p className="text-gray-500 text-xs">{service.description}</p>
              <a href="#"
  className="inline-block mt-4 mb-3 px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium text-sm rounded-full shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-purple-600">Get Started With Web Hosting</a>
              <div
                className={`w-12 h-1 bg-gradient-to-r ${service.gradient} rounded-full mt-auto opacity-70 transition-all duration-500 hover:opacity-100 hover:w-16`}
              ></div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Nav Slider */}
      <Slider
        asNavFor={nav1}
        ref={(slider2) => setNav2(slider2)}
        slidesToShow={6}
        swipeToSlide={true}
        focusOnSelect={true}
        arrows={false}
        className="mt-6"
      >
        {services.map((service, index) => (
          <div key={index} className="px-2 py-6">
            <div className="slider2 cursor-pointer flex flex-col items-center text-center p-2 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br ${service.gradient} text-white text-2xl mb-1 transition-transform duration-300 hover:scale-110`}
              >
                 {service.icon}
              </div>
              <p
                className={`text-xs font-medium text-gray-700 transition-colors duration-300 hover:${service.hover}`}
              >
                {service.title}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ServicesSlider;
