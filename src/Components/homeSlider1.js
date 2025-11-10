"use client"
import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
function homeSlider1() {
       var settings = {
    dots: true,
     infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,
    autoplay: true, 
     vertical: true,
    verticalSwiping: true,
     arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <div>
      
            <Slider {...settings}>
            <div className="right">
              <div className="card1 bg-white shadow-lg rounded-lg p-4 text-cneter mr-4 my-4 ">
                  <h1 className='text-2xl font-bold text-[#0063A5] text-center mb-3'>5 Years</h1> 
                  <p className='text-[16px] text-center'>Of combined experience in software development </p>
              </div>  
          </div>
            <div className="right ">
              <div className="card1 bg-white shadow-lg rounded-lg p-4 text-cneter mr-4 my-4 ">
                  <h1 className='text-2xl font-bold text-[#0063A5] text-center mb-3'>200+ Projects</h1> 
                  <p className='text-[16px] text-center'>Successfully delivered products</p>
              </div>  
          </div>
            <div className="right ">
              <div className="card1 bg-white shadow-lg rounded-lg p-4 text-cneter mr-4 my-4 ">
                  <h1 className='text-2xl font-bold text-[#0063A5] text-center mb-3'>100+ Clients</h1> 
                  <p className='text-[16px] text-center'>Worldwide satisfied clients</p>
              </div>  
          </div>  
            <div className="right ">
              <div className="card1 bg-white shadow-lg rounded-lg p-4 text-cneter mr-4 my-4 ">
                  <h1 className='text-2xl font-bold text-[#0063A5] text-center mb-3'>5 Years</h1> 
                  <p className='text-[16px] text-center'>Of combined experience in software development </p>
              </div>  
          </div>
            <div className="right ">
              <div className="card1 bg-white shadow-lg rounded-lg p-4 text-cneter mr-4 my-4  ">
                  <h1 className='text-2xl font-bold text-[#0063A5] text-center mb-3'>200+ Projects</h1> 
                  <p className='text-[16px] text-center'>Successfully delivered products</p>
              </div>  
          </div>
            <div className="right ">
              <div className="card1 bg-white shadow-lg rounded-lg p-4 text-cneter mr-4 my-4 ">
                  <h1 className='text-2xl font-bold text-[#0063A5] text-center mb-3'>100+ Clients</h1> 
                  <p className='text-[16px] text-center'>Worldwide satisfied clients</p>
              </div>  
          </div>  
          </Slider>
    </div>
  )
}

export default homeSlider1