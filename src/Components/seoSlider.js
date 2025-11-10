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

function seoSlider() {
  const settingsContent = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
  }; 
  return (
    <div className="w-full pb-10 bg-gradient-to-b from-[#f8fbff] via-[#edf6ff] to-[#dbeeff]">
      <div className="max-w-[1400px] mx-auto relative z-10">
      <Slider {...settingsContent}> 
              <div className="p-4">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 overflow-hidden">
              <img src="/images/insta.jpeg" alt="Photo Posts" className="w-full h-56 object-cover rounded-t-2xl" />
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold mb-2">Photo Posts</h2>
                <p className="text-gray-600">High-quality branded imagery</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 overflow-hidden">
              <img src="/images/youtube.jpeg" alt="Stories" className="w-full h-56 object-cover rounded-t-2xl" />
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold mb-2">Short Videos</h2>
                <p className="text-gray-600">TikTok/Reels style content</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 overflow-hidden">
              <img src="/images/tiktok.jpeg" alt="Reels" className="w-full h-56 object-cover rounded-t-2xl" />
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold mb-2">Stories</h2>
                <p className="text-gray-600">24-hour engaging content</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 overflow-hidden">
              <img src="/images/lindln.jpeg" alt="Content Strategy" className="w-full h-56 object-cover rounded-t-2xl" />
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold mb-2">Live Streams</h2>
                <p className="text-gray-600">Real-time audience interaction</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 overflow-hidden">
              <img src="/images/fb.avif" alt="Paid Campaigns" className="w-full h-56 object-cover rounded-t-2xl" />
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold mb-2">Carousels</h2>
                <p className="text-gray-600">Swipeable educational content</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 overflow-hidden">
              <img src="/images/twitter.avif" alt="Analytics" className="w-full h-56 object-cover rounded-t-2xl" />
              <div className="p-6 text-center">
                <h2 className="text-xl font-bold mb-2">User Content</h2>
                <p className="text-gray-600">Authentic customer stories</p>
              </div>
            </div>
          </div>
     </Slider>

      </div>
    </div>
  );
}

export default seoSlider;
