"use client";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function AmazonSlider2() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    vertical: true,
    verticalSwiping: true,
    autoplay: true,
    arrows: false,
  };

  return (
    <Slider {...settings}>
      {/* Slide 1 */}
      <div className="h-[450px] flex items-center justify-around bg-gray-100 p-4 ">
  <div className="bg-white p-6 rounded-xl shadow-lg flex-1 mr-4 text-center ">
    <h2 className="text-2xl font-bold mb-2">Sign Up & Get Approved</h2>
    <p className="text-gray-700 mb-3">
      Create your Amazon Associates account with our guidance and get approved
    </p>
    <ul className="space-y-4">
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          1.Easy registration process
        </span>
      </li>
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          2.Quick approval timeline
        </span>
      </li>
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          3.Access to millions of products
        </span>
      </li>
    </ul>
  </div>
  <div className="flex-1 flex justify-center">
    <img
      src="/images/process1.avif"
      alt="Slide 2"
      className="w-[300px] h-[200px] object-cover rounded-xl"
    />
  </div>
</div>
{/* slide 2 */}
      <div className="h-[450px] flex items-center justify-around bg-gray-100 p-4">
  <div className="bg-white p-6 rounded-xl shadow-lg flex-1 mr-4 text-center ">
    <h2 className="text-2xl font-bold mb-2">Promote Products</h2>
    <p className="text-gray-700 mb-3">
      Select relevant products and incorporate affiliate links into your content
    </p>
    <ul className="space-y-4">
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          1.Easy registration process
        </span>
      </li>
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          2.Quick approval timeline
        </span>
      </li>
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          3.Access to millions of products
        </span>
      </li>
    </ul>
  </div>
  <div className="flex-1 flex justify-center">
    <img
      src="/images/process2.avif"
      alt="Slide 2"
      className="w-[300px] h-[200px] object-cover rounded-xl"
    />
  </div>
</div>
{/* slide 3 */}
      <div className="h-[450px] flex items-center justify-around bg-gray-100 p-4">
  <div className="bg-white p-6 rounded-xl shadow-lg flex-1 mr-4 text-center ">
    <h2 className="text-2xl font-bold mb-2">Promote Products</h2>
    <p className="text-gray-700 mb-3">
      Select relevant products and incorporate affiliate links into your content
    </p>
    <ul className="space-y-4">
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          1.Easy registration process
        </span>
      </li>
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          2.Quick approval timeline
        </span>
      </li>
      <li className=" ">
        <span className="w-3 h-3 bg-blue-500 rounded-full mt-1 flex-shrink-0"></span>
        <span className="text-gray-700 font-medium hover:text-blue-600 transition-colors cursor-pointer">
          3.Access to millions of products
        </span>
      </li>
    </ul>
  </div>
  <div className="flex-1 flex justify-center">
    <img
      src="/images/process3.jpeg"
      alt="Slide 2"
      className="w-[300px] h-[200px] object-cover rounded-xl"
    />
  </div>
</div>

    </Slider>
  );
}
