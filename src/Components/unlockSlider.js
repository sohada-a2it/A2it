"use client";
import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
function unlockSlider() {
    const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    arrows: false,
  };
  return (
<Slider {...settings}>
  {[
    { img: "/images/4.avif", title: "Software Engineering" },
    { img: "/images/unlock1.avif", title: "QA Testing" },
    { img: "/images/unlock2.avif", title: "DevSecOps" },
    { img: "/images/unlock3.avif", title: "System Integration" },
    { img: "/images/unlock4.avif", title: "Maintenance" },
    { img: "/images/unlock5.jpg", title: "Cybersecurity" },
  ].map((item, i) => (
    <div key={i} className="p-2">
      <div className="relative h-[250px] rounded-lg overflow-hidden bg-[#d0d6db]">
        <img
          src={item.img}
          alt={item.title} 
          className="object-cover rounded-lg"
        />
      </div>
      <div className="bg-white mt-2 p-4 rounded-lg">
        <h2 className="text-center text-xl font-bold text-[#0063A5] py-2">
          {item.title}
        </h2>
        <p className="text-[14px] text-center">
          Professional expertise to deliver secure, scalable, and innovative solutions tailored to your business.
        </p>
      </div>
    </div>
  ))}
</Slider>

  )
}

export default unlockSlider