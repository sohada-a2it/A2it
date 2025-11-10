import React from 'react'
import SeoSlider from "@/Components/seoSlider"
function page() {
  return (
    <div>
       <section>
             <div className="container mx-auto my-16">
             <div className="amazon-banner text-center">
              <p className='text-4xl text-[#0063A5] font-bold mb-2'>SHOPIFY EXPERTS</p>
              <h1 className='text-2xl mb-2'>Grow Your Brand on Social</h1>
              <h4 className='text-lg w-[600px] mb-2 mx-auto'>We create thumb-stopping content and data-driven strategies that build communities and drive conversions.</h4>
            <div className="flex gap-4 justify-center">
                <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-[#0063A5] to-[#00B0F0]
               text-white font-semibold rounded-lg shadow-md hover:opacity-90 
               transition-all duration-300">Get Started</a>
             <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-[#0063A5] to-[#00B0F0]
               text-white font-semibold rounded-lg shadow-md hover:opacity-90 
               transition-all duration-300">See Our Work</a>
            </div>
            </div>
           </div> 
          </section>

          <section>
            <div className="expertise">
              <div className="container mx-auto">
                <div className="service text-center"> 
                <h3 className="text-sm font-semibold tracking-[3px] text-[#0063A5] uppercase mb-3">OUR EXPERTISE
                </h3>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
                 Platform-Specific <span className="text-[#00A3FF]"> Strategies</span> Apart
                </h1> 
                <p>We tailor content and campaigns for each social network's unique audience</p>
              </div>
                      {/* Expertise Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-10">
          {/* Card 1 */}
          <div className="expertise-card bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2">
            <img
              src="/images/insta.jpeg"
              alt="Instagram Growth"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <p className="font-semibold text-lg text-[#0b1a2b] mb-3">
                Instagram — 1.2M+ Followers Grown
              </p>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>📱 Content Strategy</li>
                <li>💰 Paid Campaigns</li>
                <li>🌱 Community Growth</li>
                <li>📊 Analytics Reporting</li>
              </ul>
            </div>
          </div>

          {/* Card 2 */}
          <div className="expertise-card bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2">
            <img
              src="/images/fb.avif"
              alt="YouTube Channel"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <p className="font-semibold text-lg text-[#0b1a2b] mb-3">
                Facebook 3.5M+ Monthly Reach
              </p>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>🎥 Content Strategy</li>
                <li>📈 Paid Campaigns</li>
                <li>💬 Community Growth</li>
                <li>📊 Analytics Reporting</li>
              </ul>
            </div>
          </div>

          {/* Card 3 */}
          <div className="expertise-card bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2">
            <img
              src="/images/youtube.jpeg"
              alt="TikTok Campaigns"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <p className="font-semibold text-lg text-[#0b1a2b] mb-3">
                YouTube 500K+ Subscribers
              </p>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>🎯 Content Strategy</li>
                <li>💡 Paid Campaigns</li>
                <li>🤝 Community Growth</li>
                <li>📊 Analytics Reporting</li>
              </ul>
            </div>
          </div>

          {/* Card 4 */}
          <div className="expertise-card bg-white/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-white/40 transition-all duration-500 hover:-translate-y-2">
            <img
              src="/images/lindln.jpeg"
              alt="LinkedIn Marketing"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-center">
              <p className="font-semibold text-lg text-[#0b1a2b] mb-3">
                LinkedIn 200% Engagement Boost
              </p>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>💼 Content Strategy</li>
                <li>📣 Paid Campaigns</li>
                <li>📬 Community Growth</li>
                <li>📈 Analytics Reporting</li>
              </ul>
            </div>
          </div>
        </div>
              </div>
            </div>
          </section>

          <section>
            <div className="conmtainer mx-auto">
              <div className="content">
                 <div className="text-center mb-16">
      <h6 className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">
        CONTENT CREATIOn
      </h6>
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
        Engaging Content Formats
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-base">
        We produce diverse content that captures attention and drives action
      </p>
    </div>
    {/* slider */}
    <SeoSlider></SeoSlider>

              </div>
            </div>
          </section>
    </div>
  )
}

export default page