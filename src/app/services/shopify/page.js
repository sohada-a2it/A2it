import React from 'react'
import ShopifySlider from "@/Components/shopifySlider"
import ShopifyProcess from "@/Components/ShopifyProcess"
function page() {
  return (
    <div>
      {/* Banner start part */}
          <section>
             <div className="container mx-auto my-16">
             <div className="amazon-banner text-center">
              <p className='text-4xl text-[#0063A5] font-bold mb-2'>SHOPIFY EXPERTS</p>
              <h1 className='text-2xl mb-2'>Elevate Your Ecommerce Experience</h1>
              <h4 className='text-lg w-[600px] mb-2 mx-auto'>We build high-performing Shopify stores that convert visitors into customers and drive sustainable growth for your business.</h4>
            <div className="flex gap-4 justify-center">
                <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-[#0063A5] to-[#00B0F0]
               text-white font-semibold rounded-lg shadow-md hover:opacity-90 
               transition-all duration-300"> Start Your Project</a>
             <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-[#0063A5] to-[#00B0F0]
               text-white font-semibold rounded-lg shadow-md hover:opacity-90 
               transition-all duration-300"> View Our Work</a>
            </div>
            </div>
           </div> 
          </section>
          {/* Banner end part */}

          {/* service start part */}
          <section>
            <div className="container mx-auto">
              <div className="service text-center">
                    <div className="mb-16">
                <h3 className="text-sm font-semibold tracking-[3px] text-[#0063A5] uppercase mb-3">
                  Our Services
                </h3>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
                 Comprehensive<span className="text-[#00A3FF]"> Shopify Solutions</span> Apart
                </h1>
                <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-base">
                  From initial setup to ongoing optimization, we provide everything you need to succeed with Shopify.
                </p>
              </div>
              </div>
              <div className="service-slider">
                <ShopifySlider></ShopifySlider>
              </div>
            </div>
          </section>
          {/* service end part */}

          {/* process part start */}
           <section> 
   
    <div className="w-full bg-white py-16 px-6">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
        Our Work Process
      </h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Line between steps (only for large screen, below slider) */}
        <div className="hidden lg:block absolute top-1/4 left-0 w-full h-[2px] bg-blue-200 -translate-y-1/2 z-0"></div>

        {/* Slider Section */}
       <ShopifyProcess></ShopifyProcess>
      </div>
    </div>
     </section>
          {/* process part end */}
        
      {/* success part start */}
      <section>
        <div className="container mx-auto">
          <div className="success">
                <div className="service text-center"> 
                <h3 className="text-sm font-semibold tracking-[3px] text-[#0063A5] uppercase mb-3">
                 Success Stories
                </h3>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
                 Real Results<span className="text-[#00A3FF]"> We've Delivered</span> Apart
                </h1> 
              </div>
             <div className="flex flex-wrap justify-center gap-6 p-6 bg-gray-50">
      
      {/* Card 1 */}
      <div className="success-card bg-white rounded-xl shadow-md p-6 w-80 text-center hover:shadow-lg transition-shadow">
        <img
          src="/images/success.avif.avif"
          alt="Fashion Retailer"
          className="w-full rounded-lg mb-4"
        />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Fashion Retailer Transformation
        </h2>
        <p className="text-gray-600 mb-3">
          68% faster load times, 42% increase in mobile conversions
        </p>
        <h3 className="text-lg font-bold text-emerald-600">
          $1.2M increased annual revenue
        </h3>
      </div>

      {/* Card 2 */}
      <div className="success-card bg-white rounded-xl shadow-md p-6 w-80 text-center hover:shadow-lg transition-shadow">
        <img
          src="/images/success.avif.avif"
          alt="Tech Startup"
          className="w-full rounded-lg mb-4"
        />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Health Supplement Store
        </h2>
        <p className="text-gray-600 mb-3">
          83% subscription retention, 57% more repeat customers
        </p>
        <h3 className="text-lg font-bold text-emerald-600">
         3.2x ROI within first year
        </h3>
      </div>

      {/* Card 3 */}
      <div className="success-card bg-white rounded-xl shadow-md p-6 w-80 text-center hover:shadow-lg transition-shadow">
        <img
          src="/images/success.avif.avif"
          alt="Healthcare Platform"
          className="w-full rounded-lg mb-4"
        />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Home Decor Brand
        </h2>
        <p className="text-gray-600 mb-3">
          2.5x traffic growth, 40% higher conversion rate
        </p>
        <h3 className="text-lg font-bold text-emerald-600">
          $850K in first 6 months
        </h3>
      </div>

    </div>
          </div>
        </div>
      </section>
      {/* success part end */}
    </div>
  )
}

export default page