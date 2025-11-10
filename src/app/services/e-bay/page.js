import React from 'react'
import { FaStore } from "react-icons/fa6";
import { FaTruck } from "react-icons/fa";
import { MdOutlinePayment } from "react-icons/md";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { FaArrowTrendUp } from "react-icons/fa6";
import { AiOutlineGlobal } from "react-icons/ai";
import EbaySlider from "@/Components/eBaySlider"
function page() {
  return (
    <div>
      <section>
     <div className="hosting-bannr bg-gradient-to-r from-blue-50 to-indigo-50 py-16 px-6 text-center rounded-3xl shadow-lg max-w-4xl mx-auto"> 
  {/* Main Heading */}
  <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
    E-Commerce Solutions
  </h1>

  {/* Description */}
  <p className="text-gray-600 max-w-2xl mx-auto mb-8">
    Transform your online store with powerful marketplace solutions that drive sales, enhance customer experience, and scale your business globally.
  </p>

  {/* Buttons */} 
    <a
      href="#"
      className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
    >
      Start Selling Today
    </a>  
</div>
      </section>

      <section className="relative py-20 bg-gradient-to-b from-[#f8fbff] via-[#eef6ff] to-[#d7ebff] overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            Successful Marketplace Stores
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
            Discover how we've helped businesses thrive on marketplace platforms
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img
              src="/images/market.jpeg"
              alt="Commercial Tyre"
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-6 text-center">
              <h4 className="text-sm font-semibold text-[#0063A5] mb-1">Specialty Shop</h4>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Commercial Tyre</h2>
              <p className="text-gray-600 font-medium">312% Revenue Growth</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img
              src="/images/market2.jpeg"
              alt="Electronics Hub"
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-6 text-center">
              <h4 className="text-sm font-semibold text-[#0063A5] mb-1">Electronics Hub</h4>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Gadget World</h2>
              <p className="text-gray-600 font-medium">275% Revenue Growth</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img
              src="/images/market3.jpeg"
              alt="Fashion Store"
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-6 text-center">
              <h4 className="text-sm font-semibold text-[#0063A5] mb-1">Fashion Store</h4>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Style Point</h2>
              <p className="text-gray-600 font-medium">198% Revenue Growth</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img
              src="/images/market4.jpg"
              alt="Home Essentials"
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-6 text-center">
              <h4 className="text-sm font-semibold text-[#0063A5] mb-1">Home Essentials</h4>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Cozy Living</h2>
              <p className="text-gray-600 font-medium">230% Revenue Growth</p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img
              src="/images/market5.jpg"
              alt="Beauty & Care"
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-6 text-center">
              <h4 className="text-sm font-semibold text-[#0063A5] mb-1">Beauty & Care</h4>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Glow Studio</h2>
              <p className="text-gray-600 font-medium">189% Revenue Growth</p>
            </div>
          </div>

          {/* Card 6 */}
          <div className="group bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img
              src="/images/market6.avif"
              alt="Sports Store"
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-6 text-center">
              <h4 className="text-sm font-semibold text-[#0063A5] mb-1">Sports Store</h4>
              <h2 className="text-xl font-bold text-gray-900 mb-2">ProGear</h2>
              <p className="text-gray-600 font-medium">210% Revenue Growth</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div className="container mx-auto">
      <div className="py-20 bg-gray-50">
  <div className="container mx-auto px-6">
    {/* Section Header */}
    <div className="text-center mb-16">
      <h6 className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">
        OUR E-COMMERCE SERVICES
      </h6>
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
        Complete Marketplace Solutions
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-base">
        Everything you need to launch, grow, and optimize your online store
      </p>
    </div>

    {/* Service Cards Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Card 1 */}
      <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
        <div className="text-blue-500 text-4xl mb-4">
          <FaStore />
        </div>
        <h3 className="text-2xl font-bold mb-3">Store Setup & Optimization</h3>
        <p className="text-gray-600 mb-4">
          Professional store creation with SEO-friendly product listings
        </p>
        <ul className="text-gray-500 list-disc list-inside space-y-1">
          <li>Store Design</li>
          <li>Category Structure</li>
          <li>SEO Optimization</li>
          <li>Brand Integration</li>
        </ul>
      </div>

      {/* Card 2 */}

      <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
        <div className="text-blue-500 text-4xl mb-4"> 
          <FaTruck />
        </div>
        <h3 className="text-2xl font-bold mb-3">Fulfillment Solutions</h3>
        <p className="text-gray-600 mb-4">
          Streamlined inventory and order management systems
        </p>
        <ul className="text-gray-500 list-disc list-inside space-y-1">
          <li>Inventory Sync</li>
          <li>Order Processing</li>
          <li>Shipping Integration</li>
          <li>Return Management</li>
        </ul>
      </div>
      {/* Card 3 */}
      <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
        <div className="text-blue-500 text-4xl mb-4"> 
          <MdOutlinePayment  />
        </div>
        <h3 className="text-2xl font-bold mb-3">Payment Processing</h3>
        <p className="text-gray-600 mb-4">
          Secure, multi-channel payment solutions for global sales
        </p>
        <ul className="text-gray-500 list-disc list-inside space-y-1">
          <li>Multiple Gateways</li>
          <li>Fraud Protection</li>
          <li>Currency Conversion</li>
          <li>Payout Management</li>
        </ul>
      </div>

      {/* Card 4 */}
      <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
        <div className="text-blue-500 text-4xl mb-4"> 
          <IoShieldCheckmarkOutline />
        </div>
        <h3 className="text-2xl font-bold mb-3">Seller Protection</h3>
        <p className="text-gray-600 mb-4">
          Comprehensive security and dispute resolution services
        </p>
        <ul className="text-gray-500 list-disc list-inside space-y-1">
          <li>Account Security</li>
          <li>Dispute Resolution</li>
          <li>Policy Compliance</li>
          <li>Data Protection</li>
        </ul>
      </div>

      {/* Card 5 */}
      <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
        <div className="text-blue-500 text-4xl mb-4"> 
          <FaArrowTrendUp />
        </div>
        <h3 className="text-2xl font-bold mb-3">Sales Analytics</h3>
        <p className="text-gray-600 mb-4">
          Data-driven insights to optimize performance and growth
        </p>
        <ul className="text-gray-500 list-disc list-inside space-y-1">
          <li>Performance Dashboard</li>
          <li>Customer Analytics</li>
          <li>Competitive Analysis</li>
          <li>Growth Recommendations</li>
        </ul>
      </div>

      {/* Card 6 */}
      <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
        <div className="text-blue-500 text-4xl mb-4"> 
          <AiOutlineGlobal />
        </div>
        <h3 className="text-2xl font-bold mb-3">Global Expansion</h3>
        <p className="text-gray-600 mb-4">
          International selling support and cross-border trade solutions
        </p>
        <ul className="text-gray-500 list-disc list-inside space-y-1">
          <li>Market Research</li>
          <li>Localization</li>
          <li>International Shipping</li>
          <li>Compliance Guidance</li>
        </ul>
      </div>
    </div>
  </div>
</div>
      </div>
    </section>

    <section>
      <div className="container mx-auto">
        <div className="succes">
           <div className="text-center mb-16">
      <h6 className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">
        SELLER JOURNEY
      </h6>
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
      From Setup to Success
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-base">
        Our streamlined process to get your business selling quickly
      </p>
    </div>
    {/* slider */}
    <EbaySlider></EbaySlider>
        </div>
      </div>
    </section>
    <section>
     <div className="container mx-auto text-center py-16 px-4">
  {/* Heading */}
  <div className="ready mb-8">
    <h1 className="text-4xl font-bold mb-4 text-[#0063A5]">Ready to Start Selling on Marketplace Platforms?</h1>
    <p className="text-lg text-gray-600 max-w-xl mx-auto">
      Join thousands of successful sellers who've expanded their business with our expertise.
    </p>
  </div>

  {/* Buttons */}
  <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
    <a
      href="#"
      className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition-opacity duration-300"
    >
      Launch Your Store
    </a>
    <a
      href="#"
      className="px-8 py-3 border-2 border-blue-500 text-blue-500 font-semibold rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300"
    >
      View Pricing
    </a>
  </div>
</div>

    </section>
    </div>
  )
}

export default page