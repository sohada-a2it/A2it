"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import dynamic from "next/dynamic";
import { FaCheck, FaCode, FaTag, FaShopify } from "react-icons/fa";
import { CiMobile2 } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";

// Client-side only Slider
const Slider = dynamic(() => import("react-slick"), { ssr: false });

function shopifySlider() {
  const settingsService = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
  };

  const services = [
    {
      icon: <FaCode />,
      title: "Web Designing & Development",
      desc: "Custom websites with modern design and robust functionality tailored to your business needs.",
      features: ["Responsive Design", "SEO Optimized", "SMS Integration"],
    },
    {
      icon: <FaTag />,
      title: "eBay Store Management",
      desc: "Professional eBay store setup and management with optimized product listings and sales strategies to maximize revenue.",
      features: ["Store Setup", "Product Listing Optimization", "Promoted Listings"],
    },
    {
      icon: <CiMobile2 />,
      title: "Mobile App Design & Development",
      desc: "High-performance iOS/Android apps built for engagement and scalability.",
      features: ["Cross-Platform", "Native Development", "User-Centric Design"],
    },
    {
      icon: <IoCartOutline />,
      title: "eCommerce Development Solutions",
      desc: "Complete online stores with secure payment gateways and inventory management.",
      features: ["Shopify", "WooCommerce", "Custom Solutions"],
    },
    {
      icon: <FaCode />,
      title: "SEO / SEM / PPC",
      desc: "Comprehensive strategies to boost your online visibility and conversions.",
      features: ["Search Optimization", "Pay-Per-Click", "Conversion Tracking"],
    },
  ];

  return (
    <div className="w-full py-20 bg-gradient-to-b from-[#f8fbff] via-[#edf6ff] to-[#dbeeff]">
      <div className="max-w-[1400px] mx-auto relative z-10">
      <Slider {...settingsService}>
  {services.map((service, i) => (
    <div key={i} className="px-3">
      <div className="relative group w-[380px] h-[400px] mx-auto bg-white text-[#0b1a2b] rounded-2xl shadow-md overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between">
        
        {/* Top content */}
        <div>
          <div className="flex items-center justify-center mt-6">
            <div className="flex items-center justify-center w-[70px] h-[70px] bg-[#007bff] text-white rounded-full shadow-md group-hover:scale-110 transition-all duration-300">
              <div className="text-[36px] group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
            </div>
          </div>
          <h2 className="text-[22px] font-bold mt-6 mb-4 text-center text-[#0b1a2b] tracking-wide">
            {service.title}
          </h2>
          <p className="text-[16px] leading-7 text-center px-4 text-gray-600 pb-5">
            {service.desc}
          </p>
          <div className="flex justify-center">
            <ul className="text-left space-y-2 text-sm text-gray-700">
              {service.features.map((f, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <FaCheck className="text-[#007bff]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Learn more button at bottom */}
        <div className="flex justify-center pb-4">
          <a
            href="#"
            className="inline-block px-5 py-2 rounded-lg bg-[#0063A5] text-white font-semibold text-sm transition-all duration-300 hover:bg-[#004a7c] hover:shadow-lg"
          >
            Learn more
          </a>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#007bff] opacity-0 group-hover:opacity-[0.04] transition-all duration-500 rounded-2xl"></div>
      </div>
    </div>
  ))}
</Slider>

      </div>
    </div>
  );
}

export default shopifySlider;
