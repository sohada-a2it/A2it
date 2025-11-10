import React from 'react'
import { IoAnalytics } from "react-icons/io5";
import ErpSlider from '@/Components/erpSlider';
import { LuLayers2 } from "react-icons/lu";
import { VscDebugRestart } from "react-icons/vsc";
import { RiGlobalLine } from "react-icons/ri";
import { GoShieldLock } from "react-icons/go";
import { FaCloud } from "react-icons/fa";

function page() {
  return (
    <div>
       <section>
       <div className="container mx-auto my-16">
       <div className="amazon-banner text-center">
        <p className='text-4xl text-[#0063A5] font-bold mb-2'>ENTERPRISE SOLUTIONS</p>
        <h1 className='text-2xl mb-2'>Next-Gen ERP Systems</h1>
        <h4 className='text-lg w-[600px] mb-2 mx-auto'>AI-powered enterprise platforms that unify your operations with predictive analytics and intelligent automation.</h4>
       <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-[#0063A5] to-[#00B0F0]
         text-white font-semibold rounded-lg shadow-md hover:opacity-90 
         transition-all duration-300">Request Demo</a>
      </div>
     </div> 
    </section>
    <section>
      <div className="platform my-12">
        <div className="container mx-auto" >
         <div className="text-center">
           <p className='text-[16px] text-[#0063A5] font-bold mb-1'>ENTERPRISE CAPABILITIES</p>
        <h1 className='text-2xl mb-2'>Modular Platform Architecture</h1>
        <h4 className='text-[18px] w-[600px] mx-auto'>Scalable components that adapt to your evolving business needs.</h4>
         </div>
       <div className="flex justify-around mt-10 gap-2">
             <div className="platform-card bg-white p-6 rounded-xl shadow-md  items-center text-center transition-all duration-300 hover:bg-blue-600 hover:text-white cursor-pointer w-full">
              <IoAnalytics className="text-4xl mb-4 transition-colors duration-300 group-hover:text-white mx-auto" />
              <h2 className="text-xl font-bold mb-2 transition-colors duration-300">
                AI-Powered Analytics
              </h2>
              <p className="text-gray-600 transition-colors duration-300">
                Predictive insights and machine learning models
              </p>
            </div>

             <div className="platform-card bg-white p-6 rounded-xl shadow-md  items-center text-center transition-all duration-300 hover:bg-blue-600 hover:text-white cursor-pointer w-full">
            <LuLayers2  className="text-4xl mb-4 transition-colors duration-300 group-hover:text-white mx-auto" />
            <h2 className="text-xl font-bold mb-2 transition-colors duration-300">
              Unified Data Platform
            </h2>
            <p className="text-gray-600 transition-colors duration-300">
              Single source of truth across all departments
            </p>
          </div>

             <div className="platform-card bg-white p-6 rounded-xl shadow-md  items-center text-center transition-all duration-300 hover:bg-blue-600 hover:text-white cursor-pointer w-full">
            <VscDebugRestart  className="text-4xl mb-4 transition-colors duration-300 group-hover:text-white mx-auto" />
            <h2 className="text-xl font-bold mb-2 transition-colors duration-300">
              Process Automation
            </h2>
            <p className="text-gray-600 transition-colors duration-300">
              Eliminate manual workflows with RPA
            </p>
          </div>
          </div>

             <div className="flex justify-around mt-6 gap-2">
             <div className="platform-card bg-white p-6 rounded-xl shadow-md  items-center text-center transition-all duration-300 hover:bg-blue-600 hover:text-white cursor-pointer w-full">
              <RiGlobalLine  className="text-4xl mb-4 transition-colors duration-300 group-hover:text-white mx-auto" />
              <h2 className="text-xl font-bold mb-2 transition-colors duration-300">
                Global Deployment
              </h2>
              <p className="text-gray-600 transition-colors duration-300">
              Multi-currency, language, and compliance
              </p>
            </div>

             <div className="platform-card bg-white p-6 rounded-xl shadow-md  items-center text-center transition-all duration-300 hover:bg-blue-600 hover:text-white cursor-pointer w-full">
            <GoShieldLock   className="text-4xl mb-4 transition-colors duration-300 group-hover:text-white mx-auto" />
            <h2 className="text-xl font-bold mb-2 transition-colors duration-300">
              Blockchain Security
            </h2>
            <p className="text-gray-600 transition-colors duration-300">
              Immutable audit trails and smart contracts
            </p>
          </div>
             <div className="platform-card bg-white p-6 rounded-xl shadow-md  items-center text-center transition-all duration-300 hover:bg-blue-600 hover:text-white cursor-pointer w-full">
            <FaCloud  className="text-4xl mb-4 transition-colors duration-300 group-hover:text-white mx-auto" />
            <h2 className="text-xl font-bold mb-2 transition-colors duration-300">
              Hybrid Cloud
            </h2>
            <p className="text-gray-600 transition-colors duration-300">
              Flexible deployment options
            </p>
          </div>
       </div>
        </div>
      </div>
    </section>
    <section>
      <div className="focus">
       <div className="container mx-auto">
         <div className="text-center">
           <p className='text-[16px] text-[#0063A5] font-bold mb-1'>INDUSTRY FOCUS</p>
        <h1 className='text-2xl mb-2'>Vertical-Specific Solutions</h1>
        <h4 className='text-[18px] w-[600px] mb-2 mx-auto'>Tailored ERP configurations for your industry challenges</h4>
         </div>
      {/* /slider */}
      <ErpSlider></ErpSlider>
       </div>
      </div>
    </section>

    <section>
      <div className="container mx-auto">
         <div className="text-center">
          <p className='text-[16px] text-[#0063A5] font-bold mb-1'>OUR METHODOLOGY</p>
        <h1 className='text-2xl mb-2'>Phased Implementation</h1>
        <h4 className='text-[18px] w-[600px] mb-2 mx-auto'>Minimizing disruption while maximizing value deliver</h4>
         </div>
<section className="py-10 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="flex gap-2 overflow-x-auto flex-nowrap p-2">

      {/* Card 1 */}
      <div className="flex-shrink-0 w-64 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-4">
        <div className="flex items-center justify-center mb-3 bg-gradient-to-r from-blue-100 to-blue-50 rounded-full px-3 py-1 text-blue-700 font-semibold text-sm">
          <p className="pr-2">Phase 1</p>
          <span className="border-r-2 border-blue-700 h-4 mx-2"></span>
          <p className="pl-2">2-4 Weeks</p>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">Discovery & Planning</h3>
        <ul className="space-y-2 text-gray-600 text-sm">
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Requirements workshop</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Process mapping</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Solution design</li>
        </ul>
      </div>

      {/* Card 2 */}
      <div className="flex-shrink-0 w-64 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-4">
        <div className="flex items-center justify-center mb-3 bg-gradient-to-r from-blue-100 to-blue-50 rounded-full px-3 py-1 text-blue-700 font-semibold text-sm">
          <p className="pr-2">Phase 2</p>
          <span className="border-r-2 border-blue-700 h-4 mx-2"></span>
          <p className="pl-2">4-6 Weeks</p>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">Core System Setup</h3>
        <ul className="space-y-2 text-gray-600 text-sm">
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Platform configuration</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Data Migration</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Basic automation</li>
        </ul>
      </div>

      {/* Card 3 */}
      <div className="flex-shrink-0 w-64 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-4">
        <div className="flex items-center justify-center mb-3 bg-gradient-to-r from-blue-100 to-blue-50 rounded-full px-3 py-1 text-blue-700 font-semibold text-sm">
          <p className="pr-2">Phase 3</p>
          <span className="border-r-2 border-blue-700 h-4 mx-2"></span>
          <p className="pl-2">6-8 Weeks</p>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">Module Implementation</h3>
        <ul className="space-y-2 text-gray-600 text-sm">
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Departmental rollouts</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Custom development</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Integration</li>
        </ul>
      </div>

      {/* Card 4 */}
      <div className="flex-shrink-0 w-64 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-4">
        <div className="flex items-center justify-center mb-3 bg-gradient-to-r from-blue-100 to-blue-50 rounded-full px-3 py-1 text-blue-700 font-semibold text-sm">
          <p className="pr-2">Phase 4</p>
          <span className="border-r-2 border-blue-700 h-4 mx-2"></span>
          <p className="pl-2">3-4 Weeks</p>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">Testing & Training</h3>
        <ul className="space-y-2 text-gray-600 text-sm">
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> User acceptance testing</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span>Training programs</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Documentation</li>
        </ul>
      </div>

      {/* Card 5 */}
      <div className="flex-shrink-0 w-64 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-4">
        <div className="flex items-center justify-center mb-3 bg-gradient-to-r from-blue-100 to-blue-50 rounded-full px-3 py-1 text-blue-700 font-semibold text-sm">
          <p className="pr-2">Phase 5</p>
          <span className="border-r-2 border-blue-700 h-4 mx-2"></span>
          <p className="pl-2">Ongoing</p>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">Go-Live & Support</h3>
        <ul className="space-y-2 text-gray-600 text-sm">
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Phased rollout</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Hypercare support</li>
          <li className="flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Continuous improvement</li>
        </ul>
      </div>

    </div>
  </div>
</section> 
      </div>
    </section>

    <section>
      <div className="container mx-auto my-12">
        <div className="results">
          <div className="text-center">
          <p className='text-[16px] text-[#0063A5] font-bold mb-1'>PROVEN RESULTS</p>
        <h1 className='text-2xl mb-2'>Transformative Impact</h1> 
         </div>
        </div>
    <div className="flex flex-wrap justify-between gap-6">
  {/* Card 1 */}
  <div className="flex-1 min-w-[200px] bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 text-center relative overflow-hidden">
    {/* Accent Circle */}
    <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-r from-blue-300 to-blue-100 rounded-full opacity-30"></div>

    <h1 className="text-4xl font-bold text-blue-600 mb-2">47%</h1>
    <p className="text-gray-700 font-semibold">Faster Decision Making</p>
  </div>

  {/* Card 2 */}
  <div className="flex-1 min-w-[200px] bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 text-center relative overflow-hidden">
    <div className="absolute -top-6 -left-6 w-20 h-20 bg-gradient-to-r from-indigo-300 to-indigo-100 rounded-full opacity-30"></div>
    <h1 className="text-4xl font-bold text-indigo-600 mb-2">32%</h1>
    <p className="text-gray-700 font-semibold">Reduced Operational Costs</p>
  </div>

  {/* Card 3 */}
  <div className="flex-1 min-w-[200px] bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 text-center relative overflow-hidden">
    <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-gradient-to-r from-green-300 to-green-100 rounded-full opacity-30"></div>
    <h1 className="text-4xl font-bold text-green-600 mb-2">28%</h1>
    <p className="text-gray-700 font-semibold">Increased Productivity</p>
  </div>

  {/* Card 4 */}
  <div className="flex-1 min-w-[200px] bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 text-center relative overflow-hidden">
    <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-r from-purple-300 to-purple-100 rounded-full opacity-30"></div>
    <h1 className="text-4xl font-bold text-purple-600 mb-2">63%</h1>
    <p className="text-gray-700 font-semibold">Improved Data Accuracy</p>
  </div>
</div>

      </div>
    </section>
    <section>
     <div className="container mx-auto text-center py-16 px-4">
  {/* Heading */}
  <div className="ready mb-8">
    <h1 className="text-4xl font-bold mb-4 text-[#0063A5]">Ready for Digital Transformation?</h1>
    <p className="text-lg text-gray-600 max-w-xl mx-auto">
      Let's build an intelligent ERP system that becomes your competitive advantage.
    </p>
  </div>

  {/* Buttons */}
  <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6">
    <a
      href="#"
      className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:opacity-90 transition-opacity duration-300"
    >
      Start Your ERP Journey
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