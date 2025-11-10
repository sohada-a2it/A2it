"use client"
import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css"; 
function homeSlider3() {
      var settingsClient = {
    dots: false,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: false,
    arrows: false,
    centerMode: true,
    centerPadding: "60px",
  };
  return (
    <div>
      <Slider {...settingsClient}>
<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client1.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client2.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client3.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client4.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client5.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client7.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div> 
<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client2.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client3.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client4.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client5.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div>

<div className="px-3">
<div className="client1 w-[150px] h-[150px]">
<img src="/images/client7.webp" alt="" className="w-full h-full object-contain rounded-full" />
</div>
</div> 
</Slider>
    </div>
  )
}

export default homeSlider3