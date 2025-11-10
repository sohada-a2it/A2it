import React from 'react' 
import WorkSlider from "@/Components/workSlider";
import amazonSlider from "@/Components/amazonSlider2";
import AmazonSlider2 from '@/Components/amazonSlider2';
import AmazonCounter from '@/Components/amazonCounter';
import AmazonSlider3 from "@/Components/amazonSlider3"
import AmazonSlider4 from "@/Components/amazonSlider4"
import SuccessCounter from "@/Components/successCounter"
import { CgRowLast, CgSupport, CgTrending, CgShield } from "react-icons/cg";
import { MdCenterFocusStrong } from "react-icons/md";
import { RiGlobalFill } from "react-icons/ri";
import { FaUserCog } from "react-icons/fa";
import { FaSellcast } from "react-icons/fa";
import { SiPrime } from "react-icons/si";
import { SiContentful } from "react-icons/si";
import { FaArrowTrendUp } from "react-icons/fa6";
import { HiMiniUsers } from "react-icons/hi2";

function page() { 
  return (
    <div>
    <section>
       <div className="container mx-auto my-16">
       <div className="amazon-banner text-center">
        <p className='text-4xl text-[#0063A5] font-bold mb-2'>Amazon Affiliate Program</p>
        <h1 className='text-2xl mb-2'>Unlock Revenue Streams</h1>
        <h4 className='text-lg w-[600px] mb-2 mx-auto'>Transform your digital presence into a profitable Amazon affiliate business with A2IT's expert guidance</h4>
       <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-[#0063A5] to-[#00B0F0]
         text-white font-semibold rounded-lg shadow-md hover:opacity-90 
         transition-all duration-300"> Start Earning Now</a>

      </div>
     </div>
         <WorkSlider></WorkSlider>
    </section>

   <section> 
    <div className="container mx-auto">
      <div className="w-full bg-white py-10 px-6">
      <h4 className='text-center text-[18px]'>PROCESS</h4>
      <h2 className="text-3xl font-bold text-center  mb-2 text-[#0063A5]">How The Amazon Affiliate Program Works</h2>
      <p className="text-[16px] w-[700px] mx-auto text-center text-gray-800 mb-2"> Discover how our platform helps A simple yet powerful process to start earning commissions with Amazon</p> 
    </div>
   {/* slider */} 
    <AmazonSlider2></AmazonSlider2>
    </div>
     </section>

<section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    {/* Section Header */}
    <div className="text-center mb-16">
      <h3 className="text-sm font-semibold tracking-widest text-[#0063A5] uppercase mb-3">
        OUR SERVICES
      </h3>
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-4">
        Comprehensive Amazon <span className="text-[#00A3FF]">Affiliate Services</span>
      </h1>
      <p className="text-gray-600 max-w-2xl mx-auto text-lg">
        End-to-end solutions to maximize your Amazon affiliate earnings
      </p>
    </div>

    {/* 6 Service Cards Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Card 1 */}
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 p-6 text-center">
        <img src="/images/amazonSr.avif" alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
        <h2 className="text-xl font-bold mb-2">Program Enrollment Assistance</h2>
        <p className="text-gray-600 mb-4">Step-by-step guidance to ensure a smooth enrollment process</p>
        <ul className="space-y-2 text-left max-w-xs mx-auto">
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Account Creation
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Payment Setup
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Terms Understanding
          </li>
        </ul>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 p-6 text-center">
        <img src="/images/amazonSr2.avif" alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
        <h2 className="text-xl font-bold mb-2">Niche Selection & Research</h2>
        <p className="text-gray-600 mb-4">Identify profitable niches and products with high conversion potential</p>
        <ul className="space-y-2 text-left max-w-xs mx-auto">
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Market Analysis
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Competitor Research
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Product Selection
          </li>
        </ul>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 p-6 text-center">
        <img src="/images/amazonS3.avif" alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
        <h2 className="text-xl font-bold mb-2">Content Strategy Development</h2>
        <p className="text-gray-600 mb-4">Create compelling content that drives traffic and conversions</p>
        <ul className="space-y-2 text-left max-w-xs mx-auto">
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            SEO Optimization
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Content Planning
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            CTA Implementation
          </li>
        </ul>
      </div>

      {/* Card 4 */}
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 p-6 text-center">
        <img src="/images/amazonS4.avif" alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
        <h2 className="text-xl font-bold mb-2">Affiliate Link Integration</h2>
        <p className="text-gray-600 mb-4">MSeamlessly incorporate affiliate links for maximum click-through rates</p>
        <ul className="space-y-2 text-left max-w-xs mx-auto">
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Strategic Placement
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Link Management
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
           Tracking Setup
          </li>
        </ul>
      </div>

      {/* Card 5 */}
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 p-6 text-center">
        <img src="/images/amazonS5.avif" alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
        <h2 className="text-xl font-bold mb-2">Performance Monitoring</h2>
        <p className="text-gray-600 mb-4">Data-driven insights to continuously improve your efforts</p>
        <ul className="space-y-2 text-left max-w-xs mx-auto">
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Analytics Reporting
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            A/B Testing
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Strategy Refinement
          </li>
        </ul>
      </div>

      {/* Card 6 */}
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 p-6 text-center">
        <img src="/images/amazonS6.avif" alt="" className="w-full h-48 object-cover rounded-xl mb-4" />
        <h2 className="text-xl font-bold mb-2">Compliance & Best Practices</h2>
        <p className="text-gray-600 mb-4">Ensure adherence to Amazon's guidelines and industry best practices</p>
        <ul className="space-y-2 text-left max-w-xs mx-auto">
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Policy Compliance
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Disclosure Guidance
          </li>
          <li className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
            Risk Management
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>

  <section>
    <div className="container mx-auto pb-10">
    <div className="ready text-center">
    <h1 className='text-5xl font-bold text-[#0063A5] my-3'>Ready to Unlock Your Amazon Affiliate Potential?</h1>
    <p className='text-[20px] font-medium'>Let's discuss how we can help you maximize your affiliate earnings with proven strategies.</p>
    <a
      href="#"
      className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300">
      Start Your Journey
    </a>
        </div>
        </div>
    </section>
    <section>
     <AmazonCounter></AmazonCounter>
    </section>

    <section>
      <div className="container mx-auto text-center">
       <div className="FBA  py-6 px-6 text-center">
  <h6 className="text-sm font-semibold text-[#0063A5] uppercase tracking-widest mb-2">
    AMAZON FBA FEATURES
  </h6>
  <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
    Powerful Fulfillment Solutions
  </h2>
  <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
    Leverage Amazon's vast logistics network to grow your business
  </p>
</div>

        <AmazonSlider3></AmazonSlider3>
      </div>
    </section>

    <section>
      <div className="choose">
          <div className="w-full bg-white py-16 px-6 ">
      <h4 className='text-center text-[18px]'>WHY CHOOSE A2IT</h4>
      <h2 className="text-3xl font-bold text-center  mb-2 text-[#0063A5]">Benefits of Our FBA Services</h2> 
    </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {/* 1️⃣ Scalability */}
        <div className="choose-card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-xl p-6 text-center transform hover:-translate-y-2">
          <div className="bg-gradient-to-tr from-blue-200 to-blue-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CgRowLast className="text-4xl text-blue-700" />
          </div>
          <h2 className="text-xl font-semibold text-[#0063A5] mb-2">Scalability</h2>
          <p className="text-gray-600 text-[15px]">
            Grow your business effortlessly without worrying about infrastructure.
          </p>
        </div>

        {/* 2️⃣ Reliability */}
        <div className="choose-card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-xl p-6 text-center transform hover:-translate-y-2">
          <div className="bg-gradient-to-tr from-green-200 to-green-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MdCenterFocusStrong className="text-4xl text-green-700" />
          </div>
          <h2 className="text-xl font-semibold text-[#0063A5] mb-2">Focus on Core Business</h2>
          <p className="text-gray-600 text-[15px]">
           Outsource logistics to concentrate on product development
          </p>
        </div>

        {/* 3️⃣ Growth */}
        <div className="choose-card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-xl p-6 text-center transform hover:-translate-y-2">
          <div className="bg-gradient-to-tr from-pink-200 to-pink-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <RiGlobalFill className="text-4xl text-pink-700" />
          </div>
          <h2 className="text-xl font-semibold text-[#0063A5] mb-2">Global Reach</h2>
          <p className="text-gray-600 text-[15px]">
            Access customers worldwide through Amazon's network
          </p>
        </div>

        {/* 4️⃣ 24/7 Support */}
        <div className="choose-card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-xl p-6 text-center transform hover:-translate-y-2">
          <div className="bg-gradient-to-tr from-yellow-200 to-orange-300 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaUserCog className="text-4xl text-orange-700" />
          </div>
          <h2 className="text-xl font-semibold text-[#0063A5] mb-2">Enhanced Customer Experience</h2>
          <p className="text-gray-600 text-[15px]">
            Provide fast, reliable shipping with Amazon's trusted service
          </p>
        </div>
      </div>
      </div>
    </section>

    <section>
      <div className="success">
        <div className="container mx-auto text-center p-16">
              <h2 className="text-xl font-semibold text-[#0063A5] mb-2">SUCCESS STORY</h2>
          <h4 className="text-gray-600 text-[15px]">
            Consumer Electronics Brand Scaling
          </h4>
          <p>Optimized product listings and efficient inventory management led to higher sales and improved customer experiences.</p>
          <div className="success-counter">
           <SuccessCounter></SuccessCounter>
          </div>
        </div>
      </div>
    </section>
      <section>
     <div className="container mx-auto text-center pb-6 px-4">
  {/* Heading */}
  <div className="ready mb-8">
    <h1 className="text-4xl font-bold mb-4 text-[#0063A5]">Ready to Streamline Your FBA Operations?</h1>
    <p className="text-lg text-gray-600 max-w-xl mx-auto">
      Let our experts handle Amazon FBA while you focus on growing your business
    </p>
  </div>

  {/* Buttons */}
  <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
    <a
      href="#"
      className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition-opacity duration-300"
    >
      Start With FBA
    </a>
    <a
      href="#"
      className="px-8 py-3 border-2 border-blue-500 text-blue-500 font-semibold rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300"
    >
      View Case Studis
    </a>
  </div>
</div>
    </section>

    <section> 
        <div className="container mx-auto py-10">  
          <div className="amazon-vendor text-center">
        <p className='text-4xl text-[#0063A5] font-bold mb-2'>Amazon Vendor Central</p>
        <h1 className='text-2xl mb-2'>Sell Smarter with Vendor Central</h1>
        <h4 className='text-lg w-[600px] mb-2 mx-auto'>Partner directly with Amazon to scale your brand — we’ll guide you from strategy to execution for long-term growth.</h4>
       <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-[#0063A5] to-[#00B0F0]
         text-white font-semibold rounded-lg shadow-md hover:opacity-90 
         transition-all duration-300"> Get Started</a>
      </div>
          </div> 
    </section> 

           <section className="bg-gradient-to-br from-[#f0f7ff] to-[#ffffff] py-16 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0063A5] mb-3">
          Key Features of Vendor Central
        </h2>
        <p className="text-gray-600 text-[17px]">
          Why top manufacturers and brands choose Vendor Central
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 max-w-6xl mx-auto">
        {/* 1️⃣ Scalability */}
        <div className="group relative p-[1px] rounded-2xl bg-gradient-to-tr from-blue-300 to-blue-600 hover:shadow-xl transition-all duration-300">
          <div className="bg-white rounded-2xl p-6 text-center h-full hover:bg-blue-50 transition-all duration-300">
            <div className="bg-gradient-to-tr from-blue-200 to-blue-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <FaSellcast className="text-4xl text-blue-700" />
            </div>
            <h3 className="text-lg font-semibold text-[#0063A5] mb-2">Bulk Selling</h3>
            <p className="text-gray-600 text-[15px]">
              Sell directly to Amazon in wholesale volumes.
            </p>
          </div>
        </div>

        {/* 2️⃣ Security */}
        <div className="group relative p-[1px] rounded-2xl bg-gradient-to-tr from-green-300 to-green-600 hover:shadow-xl transition-all duration-300">
          <div className="bg-white rounded-2xl p-6 text-center h-full hover:bg-green-50 transition-all duration-300">
            <div className="bg-gradient-to-tr from-green-200 to-green-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <SiPrime className="text-4xl text-green-700" />
            </div>
            <h3 className="text-lg font-semibold text-[#0063A5] mb-2">Prime Eligibility</h3>
            <p className="text-gray-600 text-[15px]">
             Your products automatically qualify for Prime.
            </p>
          </div>
        </div>

        {/* 3️⃣ Profitability */}
        <div className="group relative p-[1px] rounded-2xl bg-gradient-to-tr from-yellow-300 to-orange-500 hover:shadow-xl transition-all duration-300">
          <div className="bg-white rounded-2xl p-6 text-center h-full hover:bg-orange-50 transition-all duration-300">
            <div className="bg-gradient-to-tr from-yellow-200 to-orange-300 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <SiContentful className="text-4xl text-orange-700" />
            </div>
            <h3 className="text-lg font-semibold text-[#0063A5] mb-2">A+ Content</h3>
            <p className="text-gray-600 text-[15px]">
              Enhanced brand pages and product storytelling.
            </p>
          </div>
        </div>

        {/* 4️⃣ Growth */}
        <div className="group relative p-[1px] rounded-2xl bg-gradient-to-tr from-pink-300 to-pink-600 hover:shadow-xl transition-all duration-300">
          <div className="bg-white rounded-2xl p-6 text-center h-full hover:bg-pink-50 transition-all duration-300">
            <div className="bg-gradient-to-tr from-pink-200 to-pink-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <FaArrowTrendUp className="text-4xl text-pink-700" />
            </div>
            <h3 className="text-lg font-semibold text-[#0063A5] mb-2">AMS Access</h3>
            <p className="text-gray-600 text-[15px]">
              Exclusive Amazon Marketing Services campaigns.
            </p>
          </div>
        </div>

        {/* 5️⃣ Support */}
        <div className="group relative p-[1px] rounded-2xl bg-gradient-to-tr from-purple-300 to-purple-600 hover:shadow-xl transition-all duration-300">
          <div className="bg-white rounded-2xl p-6 text-center h-full hover:bg-purple-50 transition-all duration-300">
            <div className="bg-gradient-to-tr from-purple-200 to-purple-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <HiMiniUsers className="text-4xl text-purple-700" />
            </div>
            <h3 className="text-lg font-semibold text-[#0063A5] mb-2">Amazon Managed</h3>
            <p className="text-gray-600 text-[15px]">
              Fulfillment, service & returns handled by Amazon.
            </p>
          </div>
        </div>
      </div>
    </section> 

    <section>
      <div className="container mx-auto">
        <div className="a2it text-center">
           <h3 className="text-lg font-semibold text-[#0063A5] mb-2">Getting Started with A2IT</h3>
            <p className="text-gray-600 text-[15px]">
              Our step-by-step process to unlock your Vendor Central potential
            </p>
            <AmazonSlider4></AmazonSlider4>
        </div>
      </div>
    </section>
       <section>
     <div className="container mx-auto text-center py-16 px-4">
  {/* Heading */}
  <div className="ready mb-8">
    <h1 className="text-4xl font-bold mb-4 text-[#0063A5]">Ready to Scale with Vendor Central?</h1>
    <p className="text-lg text-gray-600 max-w-xl mx-auto">
      Let A2IT guide your journey to becoming one of Amazon’s trusted suppliers.
    </p>
  </div>

  {/* Buttons */}
  <div className=" items-center gap-4 mt-6">
    <a
      href="#"
      className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition-opacity duration-300"
    >
      Start 
    </a> 
  </div>
</div>
    </section>

    <section>
      <div className="marketing">
        <div className="container mx-auto text-center">
           <h1 className="text-4xl font-bold mb-4 text-[#0063A5]">Amazon Marketing Services</h1>
    <p className="text-lg text-gray-600 max-w-xl mx-auto">
      At A2IT, we specialize in providing comprehensive Amazon Marketing Services (AMS) that empower brands to enhance visibility, optimize product listings, and drive conversions.
    </p>
     <h2>Core Components of A2IT's Amazon Marketing Services</h2>
     <div className="my-6 gap-4"> 
           <div className="group relative p-[1px] rounded-2xl bg-gradient-to-tr from-pink-300 to-pink-600 hover:shadow-xl transition-all duration-300">
          <div className="bg-white rounded-2xl p-6 text-center h-full hover:bg-pink-50 transition-all duration-300">
            <div className="bg-gradient-to-tr from-pink-200 to-pink-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <FaArrowTrendUp className="text-4xl text-pink-700" />
            </div>
            <h3 className="text-lg font-semibold text-[#0063A5] mb-2">AMS Access</h3>
            <p className="text-gray-600 text-[15px]">
              Exclusive Amazon Marketing Services campaigns.
            </p>
          </div>
        </div>
     </div>
    <div className="marketing-service">
       <h2>Core Components of A2IT's Amazon Marketing Services</h2>
<div className="flex justify-center gap-4">
                 {/* 1️⃣ Scalability */}
        <div className="choose-card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-xl p-6 text-center transform hover:-translate-y-2">
          <div className="bg-gradient-to-tr from-blue-200 to-blue-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CgRowLast className="text-4xl text-blue-700" />
          </div>
          <h2 className="text-xl font-semibold text-[#0063A5] mb-2">Scalability</h2>
          <p className="text-gray-600 text-[15px]">
            Grow your business effortlessly without worrying about infrastructure.
          </p>
        </div>

        {/* 2️⃣ Reliability */}
        <div className="choose-card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-xl p-6 text-center transform hover:-translate-y-2">
          <div className="bg-gradient-to-tr from-green-200 to-green-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MdCenterFocusStrong className="text-4xl text-green-700" />
          </div>
          <h2 className="text-xl font-semibold text-[#0063A5] mb-2">Focus on Core Business</h2>
          <p className="text-gray-600 text-[15px]">
           Outsource logistics to concentrate on product development
          </p>
        </div>
</div>
    </div>

        </div>
      </div>
    </section>
    </div>
  )
}

export default page