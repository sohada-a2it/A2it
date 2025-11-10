"use client"
import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { AiFillCustomerService } from "react-icons/ai";

function amazonSlider3() {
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
  {/* Card 1 */}
  <div className="card1 bg-white shadow-lg rounded-lg p-6 text-center w-full max-w-md h-[200px]">
    <AiFillCustomerService className="mx-auto mb-4 text-4xl text-[#0063A5]" />
    <h1 className='text-2xl font-bold text-[#0063A5] mb-2'>Customer Service & Returns</h1>
    <p className='text-[16px]'>Amazon handles inquiries, returns, and refunds professionally</p>
  </div>

  {/* Card 2 */}
  <div className="card1 bg-white shadow-lg rounded-lg p-6 text-center w-full max-w-md h-[200px]">
    <AiFillCustomerService className="mx-auto mb-4 text-4xl text-[#0063A5]" />
    <h1 className='text-2xl font-bold text-[#0063A5] mb-2'>Fast Shipping</h1>
    <p className='text-[16px]'>Get your products delivered quickly and reliably.</p>
  </div>

  {/* Card 3 */}
  <div className="card1 bg-white shadow-lg rounded-lg p-6 text-center w-full max-w-md h-[200px]">
    <AiFillCustomerService className="mx-auto mb-4 text-4xl text-[#0063A5]" />
    <h1 className='text-2xl font-bold text-[#0063A5] mb-2'>Secure Payment</h1>
    <p className='text-[16px]'>Your transactions are safe and protected.</p>
  </div>

  {/* Card 4 */}
  <div className="card1 bg-white shadow-lg rounded-lg p-6 text-center w-full max-w-md h-[200px]">
    <AiFillCustomerService className="mx-auto mb-4 text-4xl text-[#0063A5]" />
    <h1 className='text-2xl font-bold text-[#0063A5] mb-2'>Quality Products</h1>
    <p className='text-[16px]'>We ensure the best quality for all products.</p>
  </div>

  {/* Card 5 */}
  <div className="card1 bg-white shadow-lg rounded-lg p-6 text-center w-full max-w-md h-[200px]">
    <AiFillCustomerService className="mx-auto mb-4 text-4xl text-[#0063A5]" />
    <h1 className='text-2xl font-bold text-[#0063A5] mb-2'>24/7 Support</h1>
    <p className='text-[16px]'>We are always here to help you anytime.</p>
  </div> 
   
          </Slider>
    </div>
  )
}

export default amazonSlider3