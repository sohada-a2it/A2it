"use client"
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { FaSalesforce } from "react-icons/fa";
import {  FaMobileAlt, FaShieldAlt } from "react-icons/fa";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
 

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

export default function App() {
     const cards = [
    { img: "/images/matters1.avif",
      icon: <FaSalesforce/>,
      title: "Stronger Sale",
      description:
      "Intuitive, fast, and secure experiences lead to more completed purchases and customer retention.",
      gradient: "from-blue-400 to-blue-600",
    },
    {
      img: "/images/matters2.avif",
      icon: <FaMobileAlt/>,
      title: "Trust Through Consistency",
      description:
      "Every visual detail supports your brand identity, building trust that drives sales.",
      gradient: "from-green-400 to-teal-500",
    },
    {
      img: "/images/matters3.avif",
      icon: <FaShieldAlt/>,
      title: "Your Digital Hub",
      description:
        "A well-built store amplifies the efficacy of marketing, social media, and email campaigns.",
      gradient: "from-purple-500 to-pink-500",
    },
  ];
  return (
    <>
    <Swiper
   pagination={{
    type: 'progressbar',
    clickable: true,  
  }}
  navigation={true}
  modules={[Pagination, Navigation]}
  className="mySwiper"
  spaceBetween={30}
  slidesPerView={1}
  breakpoints={{
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
>
  {cards.map((card, idx) => (
    <SwiperSlide key={idx}>
      <div className="relative group bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl">
        <img src={card.img} alt={card.title} className="w-full h-48 object-cover" />
        
        {/* Decorative Gradient Overlay */}
        <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br ${card.gradient} opacity-40 blur-3xl`}></div>

        <div className="p-8 flex flex-col items-center text-center relative z-10">
          {/* Card Icon */}
          <div
            className={`w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-br ${card.gradient} text-white text-4xl mb-6 shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
          >
            {card.icon}
          </div>

          {/* Card Title & Description */}
          <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
          <p className="text-gray-600 text-base">{card.description}</p>
        </div>

        {/* Bottom Accent Bar */}
        <div
          className={`h-2 w-full bg-gradient-to-r ${card.gradient} opacity-70 transition-all duration-500 group-hover:opacity-100`}
        ></div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>

    </>
  );
}
