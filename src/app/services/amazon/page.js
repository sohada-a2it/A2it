import React from 'react' 
import WorkSlider from "@/Components/workSlider";
import amazonSlider from "@/Components/amazonSlider2";
import AmazonSlider2 from '@/Components/amazonSlider2';
import AmazonCounter from '@/Components/amazonCounter';
import AmazonSlider3 from "@/Components/amazonSlider3"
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
      <div className="container mx-auto">
       <div className="FBA  py-16 px-6 text-center">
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
    </div>
  )
}

export default page