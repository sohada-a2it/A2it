import React from 'react'
import HostingSlider from"@/Components/hostingSlider"
import { TbWorld } from "react-icons/tb";
import { GoCpu } from "react-icons/go";
import { CiCloud } from "react-icons/ci";
import { HiServerStack } from "react-icons/hi2";
import { GiComputing } from "react-icons/gi";
import { IoLocationOutline } from "react-icons/io5";

function page() {
  return (
    <div>
      <section>
     <div className="hosting-bannr bg-gradient-to-r from-blue-50 to-indigo-50 py-16 px-6 text-center rounded-3xl shadow-lg max-w-4xl mx-auto">
  {/* Small Heading */}
  <h6 className="text-sm text-blue-500 font-semibold mb-2 tracking-widest">
    ENTERPRISE HOSTING
  </h6>

  {/* Main Heading */}
  <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
    High-Performance Hosting Solutions
  </h1>

  {/* Description */}
  <p className="text-gray-600 max-w-2xl mx-auto mb-8">
    Enterprise-grade server infrastructure with 99.99% uptime, global CDN, and military-grade security.
  </p>

  {/* Buttons */}
  <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
    <a
      href="#"
      className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
    >
      Get Custom Quote
    </a>
    <a
      href="#"
      className="px-8 py-3 border-2 border-blue-500 text-blue-500 font-semibold rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300"
    >
      View More
    </a>
  </div>
</div>
      </section>

      <section>
        <div className="container mx-auto mt-10">
          <div className="solution">
             <div className="text-center">
          <p className='text-[16px] text-[#0063A5] font-bold mb-1'>OUR SOLUTIONS</p>
        <h1 className='text-2xl mb-2'>Comprehensive Hosting Services</h1> 
        <h6>Choose the perfect hosting solution for your needs</h6>
         </div>
          </div>
          {/* slider */}
          <HostingSlider></HostingSlider>
        </div>
      </section>

      <section>
        <div className="container mx-auto">
          <div className="technical">
            <div className="w-full bg-white px-6">
      <h4 className='text-center text-[18px]'>TECHNICAL SPECIFICATIONS</h4>
      <h2 className="text-3xl font-bold text-center  mb-2 text-[#0063A5]">Scalable Hosting Infrastructure</h2>
      <p className="text-[16px] w-[700px] mx-auto text-center text-gray-800 mb-12">Enterprise-grade solutions for every workload</p> 
    </div>
   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12 container mx-auto">
  {/* Card 1 */}
  <div className="technical-card bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 border border-gray-100">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white text-2xl shadow-md">
        <CiCloud />
      </div>
      <p className="text-lg font-semibold text-gray-800">Cloud Hosting</p>
    </div>

    <div className="space-y-3">
      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <CiCloud  className="text-blue-500" />
          <p>CPU Cores</p>
        </div>
        <p className="font-semibold text-gray-800">4–64</p>
      </div>

      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-green-500" />
          <p>RAM</p>
        </div>
        <p className="font-semibold text-gray-800">8-256GB</p>
      </div>

      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-pink-500" />
          <p>Storage</p>
        </div>
        <p className="font-semibold text-gray-800">100GB-4TB</p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-yellow-500" />
          <p>Bandwidth</p>
        </div>
        <p className="font-semibold text-gray-800">Unmetered</p>
      </div>
    </div>
  </div>

  {/* Card 2 */}
  <div className="technical-card bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 border border-gray-100">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-teal-500 text-white text-2xl shadow-md">
        <HiServerStack  />
      </div>
      <p className="text-lg font-semibold text-gray-800">Dedicated Servers</p>
    </div>

    <div className="space-y-3">
      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-green-500" />
          <p>Processors</p>
        </div>
        <p className="font-semibold text-gray-800">Dual Xeon</p>
      </div>

      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-blue-500" />
          <p>RAM</p>
        </div>
        <p className="font-semibold text-gray-800">32-512GB</p>
      </div>

      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-pink-500" />
          <p>Storage</p>
        </div>
        <p className="font-semibold text-gray-800">RAID NVMe</p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-yellow-500" />
          <p>Uplink</p>
        </div>
        <p className="font-semibold text-gray-800">10-100Gbps</p>
      </div>
    </div>
  </div>

  {/* Card 3 */}
  <div className="technical-card bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 border border-gray-100">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-red-500 text-white text-2xl shadow-md">
        <GiComputing  />
      </div>
      <p className="text-lg font-semibold text-gray-800">VPS Hosting</p>
    </div>

    <div className="space-y-3">
      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <IoLocationOutline  className="text-red-500" />
          <p>Locations</p>
        </div>
        <p className="font-semibold text-gray-800">50+</p>
      </div>

      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-green-500" />
          <p>Latency</p>
        </div>
        <p className="font-semibold text-gray-800">10ms</p>
      </div>

      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-blue-500" />
          <p>Cache</p>
        </div>
        <p className="font-semibold text-gray-800">1TB+</p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-gray-600">
          <GoCpu className="text-yellow-500" />
          <p>Tiering</p>
        </div>
        <p className="font-semibold text-gray-800">Smart</p>
      </div>
    </div>
  </div>
</div>

          </div>
        </div>
      </section>
      <section>
    <div className="container mx-auto">
        <div className="ready text-center">
        <h1 className='text-5xl font-bold text-[#0063A5] my-3'>Ready to Create Something Amazing?</h1>
        <p className='text-[20px] font-medium'>Let's collaborate to bring your vision to life with our expertise</p>
        <a
  href="#"
  className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300">
  Get in Touch
</a>

    </div>
    </div>
</section>
    </div>
  )
}

export default page