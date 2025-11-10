import React from 'react';  
import WebSlider1 from "@/Components/webSlider1"
import WebSlider2 from "@/Components/webSlider2"
import WebProcess from "@/Components/WebProcess"
import WebProcess2 from "@/Components/webProcess2"
import WebCounter from "@/Components/WebCounter"
import { GiFlatPlatform } from "react-icons/gi"; 
import { FaCheck } from "react-icons/fa"; 
import { IoCodeSlash } from "react-icons/io5";
import { CiMobile1 } from "react-icons/ci";
import { FaOpencart } from "react-icons/fa";
import { FaLayerGroup } from "react-icons/fa";
import { CgWebsite } from "react-icons/cg";
import { CiMobile2 } from "react-icons/ci";
import { SiPlatformdotsh } from "react-icons/si";
import { MdOutlineDesignServices } from "react-icons/md";
import { MdDeveloperMode } from "react-icons/md";
import { SiGoogleanalytics } from "react-icons/si";
import { MdDomainVerification } from "react-icons/md"; 
import { MdContentPasteSearch } from "react-icons/md";
import { SiCssdesignawards } from "react-icons/si";
import { FaEye } from "react-icons/fa";
import { SiVitest } from "react-icons/si";
import { SiPeakdesign } from "react-icons/si";
import { SiAltiumdesigner } from "react-icons/si";


const  WebDev =()=> {
      const settingsApps = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    vertical: true,
    verticalSwiping: true,

    beforeChange: function(currentSlide, nextSlide) {
      console.log("before change", currentSlide, nextSlide);
    },
    afterChange: function(currentSlide) {
      console.log("after change", currentSlide);
    }
  };

    const services = [
{
icon:<SiAltiumdesigner  className="pl-6 text-[60px] text-[#0063A5]" />,
title: "Custom Web Design",
description: "Bespoke designs that reflect your brand identity and engage your audience",
features: ["UI/UX Design", "Wireframing", "Prototyping", "Brand Integration"],
},
{
icon:<IoCodeSlash className="pl-6 text-[60px] text-[#0063A5]" />,
title: "Web Development",
description: "High-performance websites built with modern technologies",
features: ["React/Next.js", "Node.js", "Headless CMS", "API Integration"],
},
{
icon:<CiMobile1  className="pl-6 text-[60px] text-[#0063A5]" />,
title: "Mobile Optimization",
description: "Flawless experiences across all devices and screen sizes",
features: ["Responsive Design", "PWA", "Touch Optimization", "Performance Tuning"],
},
{
icon:<FaOpencart className="pl-6 text-[60px] text-[#0063A5]" />,
title: "E-Commerce Solutions",
description: "High-converting online stores with seamless checkout",
features: ["Shopify", "WooCommerce", "Payment Gateways", "Inventory Management"],
},
{
icon:<FaLayerGroup className="pl-6 text-[60px] text-[#0063A5]" />,
title: "CMS Development",
description: "Easy-to-manage websites with powerful content systems",
features: ["WordPress", "Strapi", "Custom CMS", "User Roles"],
},
{
icon:<CgWebsite className="pl-6 text-[60px] text-[#0063A5]" />,
title: "Website Maintenance",
description: "Ongoing support to keep your site secure and updated",
features: ["Security Updates", "Performance Optimization", "Content Updates", "Backups"],
},
];

const Design = [
  {
    title: "User Research",
    icon: <MdContentPasteSearch  className="text-4xl text-blue-600" />,
    description: "Understand your users through comprehensive research methods",
    features: ["User Interviews", "Persona Development", "Market Analysis", "Competitive Audit"],
  },
  {
    title: "UX Strategy",
    icon: <SiCssdesignawards  className="text-4xl text-pink-500" />,
    description: "Develop a clear plan to achieve your business and user goals",
    features: ["User Journey Mapping", "Information Architecture", "Content Strategy", "UX Roadmapping"],
  },
  {
    title: "UI Design",
    icon: <FaEye  className="text-4xl text-green-500" />,
    description: "Create visually stunning interfaces that delight users",
    features: ["Visual Design", "Design Systems", "Interaction Design", "Brand Integration"],
  },
  {
    title: "Usability Testing",
    icon: <SiVitest  className="text-4xl text-yellow-500" />,
    description: "Validate designs with real users to ensure effectiveness",
    features: ["Prototype Testing", "A/B Testing", "User Feedback Sessions", "Analytics Review"],
  },
  {
    title: "Mobile App Design",
    icon: <CiMobile1 className="text-4xl text-purple-600" />,
    description: "Design exceptional mobile experiences for iOS and Android",
    features: ["iOS Human Interface", "Material Design", "Responsive Layouts", "Touch Optimization"],
  },
  {
    title: "Design Optimization",
    icon: <SiPeakdesign  className="text-4xl text-orange-500" />,
    description: "Improve existing designs based on data and user feedback",
    features: ["Conversion Rate Optimization", "Accessibility Audit", "Performance Review", "UI Refinement"],
  },
];


  return (
    <> 
     <section>
        <div className="container mx-auto">
            <div className="banner text-center">
            <h1 className='text-3xl text-[#0063A5] font-bold mt-10'>Web Design & Development</h1>
            <p className='text-[16px] w-[600px] mx-auto py-2'>We craft beautiful, high-performance websites that drive measurable business results through strategic design and cutting-edge technology.</p>
            <a href="#" className="inline-block bg-[#0063A5] hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors duration-300">Get Free Consultation</a>

        </div>
        </div>
     </section>

     <section>
        <div className="project">
        <div className="container mx-auto">
                <div className="project-text text-center">
                <h1 className='text-3xl text-[#0063A5] font-bold mt-10'>Our Web Projects</h1>
                <p className='text-[16px] w-[600px] mx-auto py-2'>See our successful website designs and development work</p>
            </div>
   {/* slider */}
   <WebSlider1></WebSlider1>
    <div className="web-service container mx-auto">
       <div className="text-center my-12">
         <h3 className='text-3xl font-bold text-[#0063A5]'>OUR SERVICES</h3>
        <h2 className='text-2xl '>Comprehensive Web Solutions</h2>
        <p className='text-lg text-[#0063A5]'>End-to-end services tailored to your business objectives</p>
       </div>
           <div className="container mx-auto px-4 "> 
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex items-center gap-3 mb-4 text-blue-600">
              <h1>{service.icon}</h1>
              <h3 className="text-xl font-semibold">{service.title}</h3>
            </div>
            <p className="text-gray-600 mb-4">{service.description}</p>
            <div className="flex flex-col gap-2 text-gray-800 font-medium">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <FaCheck className="text-green-500 min-w-[20px]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
        </div>
        </div>
     </section>

     <section> 
    <div className="w-full bg-white py-16 px-6">
       <h2 className="text-sm md:text-base font-semibold tracking-[4px] text-[#0063A5] uppercase mb-3 text-center">
      Our Work Process
    </h2>
        <h1 className="text-center text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-4">
      How We <span className="text-[#00A3FF]">Build Success</span>
    </h1>
      <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
      A proven methodology that delivers exceptional results, ensuring every project achieves measurable impact and long-term success.
    </p>

      <div className="relative max-w-6xl mx-auto">
        {/* Line between steps (only for large screen, below slider) */}
        <div className="hidden lg:block absolute top-1/4 left-0 w-full h-[2px] bg-blue-200 -translate-y-1/2 z-0"></div>

        {/* Slider Section */}
        <WebProcess></WebProcess>
      </div>
    </div>
     </section>
     
      <section>
    <div className="container mx-auto pb-10">
    <div className="ready text-center">
    <h1 className='text-5xl font-bold text-[#0063A5] my-3'>Ready to Transform Your Digital Presence</h1>
    <p className='text-[20px] font-medium'>Let's discuss how we can create a website that drives real business results.</p>
    <a
      href="#"
      className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300">
      Get Started Now
    </a>
        </div>
        </div>
    </section>

     <section>
            {/* counter */}
            <WebCounter></WebCounter>
     </section>

     {/* mobile apps start */}
     <section>
      <div className="apps">
        <div className="container mx-auto">
        <div className="apps text-center py-10"> 
          <h3 className="text-sm font-semibold tracking-[3px] text-[#0063A5] uppercase mb-3">
            OUR WORK
          </h3>
          <h1 className="text-4xl font-extrabold text-gray-800 leading-tight">
            Featured<span className="text-[#00A3FF]"> Mobile Apps</span>  
          </h1> 
            <p>Cutting-edge mobile solutions across various industries</p>
        </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
      
      {/* Card 1 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 text-center flex flex-col items-center">
        <img src="/images/fitness.jpg" alt="Fitness Tracker" className="w-full h-40 object-cover rounded-xl mb-4" />
        <h3 className="text-blue-600 font-semibold">Health & Wellness</h3>
        <h4 className="text-gray-800 font-bold text-lg">Fitness Tracker</h4>
        <p className="text-gray-600 mt-2 text-sm">AI-powered fitness app with personalized workout plans</p>
      </div>

      {/* Card 2 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 text-center flex flex-col items-center">
        <img src="/images/feature12.jpeg" alt="Nutrition Guide" className="w-full h-40 object-cover rounded-xl mb-4" />
        <h3 className="text-green-600 font-semibold">FinTech</h3>
        <h4 className="text-gray-800 font-bold text-lg">Digital Wallet</h4>
        <p className="text-gray-600 mt-2 text-sm">Secure mobile payments with biometric authentication</p>
      </div>

      {/* Card 3 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 text-center flex flex-col items-center">
        <img src="/images/feature5.jpeg" alt="Meditation App" className="w-full h-40 object-cover rounded-xl mb-4" />
        <h3 className="text-purple-600 font-semibold">On-Demand</h3>
        <h4 className="text-gray-800 font-bold text-lg">Food Delivery</h4>
        <p className="text-gray-600 mt-2 text-sm">Real-time food ordering with live tracking</p>
      </div>

      {/* Card 4 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 text-center flex flex-col items-center">
        <img src="/images/gal5.jpeg" alt="Sleep Tracker" className="w-full h-40 object-cover rounded-xl mb-4" />
        <h3 className="text-indigo-600 font-semibold">Community</h3>
        <h4 className="text-gray-800 font-bold text-lg">Social Network</h4>
        <p className="text-gray-600 mt-2 text-sm">Niche community platform with rich media sharing</p>
      </div>

      {/* Card 5 */}
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 text-center flex flex-col items-center">
        <img src="/images/feature9.jpeg" alt="Hydration App" className="w-full h-40 object-cover rounded-xl mb-4" />
        <h3 className="text-teal-600 font-semibold">Education</h3>
        <h4 className="text-gray-800 font-bold text-lg">E-Learning</h4>
        <p className="text-gray-600 mt-2 text-sm">Interactive courses with progress tracking</p>
      </div>

    </div>
        </div>
      </div>
     </section>
     {/* mobile apps end */}
    
    {/* mobile soliution start */}
       <section>
          <div className="container mx-auto">
          <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h6 className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">
            WHAT WE OFFER
          </h6>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Comprehensive Mobile Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base">
           End-to-end services to bring your mobile vision to life
          </p>
        </div>
    
        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <div className="text-blue-500 text-4xl mb-4">
              <CiMobile2  />
            </div>
            <h3 className="text-2xl font-bold mb-3">Native App Development</h3>
            <p className="text-gray-600 mb-4">
              High-performance iOS and Android apps built with platform-specific technologies
            </p>
            <ul className="text-gray-500 list-disc list-inside space-y-1">
              <li>Swift & Kotlin</li>
              <li>Platform-specific UI/UX</li>
              <li>Full hardware access</li>
              <li>App Store optimization</li>
            </ul>
          </div>
    
          {/* Card 2 */}
    
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <div className="text-blue-500 text-4xl mb-4"> 
              <SiPlatformdotsh  />
            </div>
            <h3 className="text-2xl font-bold mb-3">Cross-Platform Development</h3>
            <p className="text-gray-600 mb-4">
             Single codebase for both platforms with native-like performance
            </p>
            <ul className="text-gray-500 list-disc list-inside space-y-1">
              <li>React Native</li>
              <li>Flutter</li>
              <li>Code reusability</li>
              <li>Hot reload</li>
            </ul>
          </div>
          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <div className="text-blue-500 text-4xl mb-4"> 
              <MdOutlineDesignServices   />
            </div>
            <h3 className="text-2xl font-bold mb-3">UI/UX Design</h3>
            <p className="text-gray-600 mb-4">
             Beautiful, intuitive interfaces that delight users
            </p>
            <ul className="text-gray-500 list-disc list-inside space-y-1">
              <li>User research</li>
              <li>Wireframing</li>
              <li>Prototyping</li>
              <li>Design systems</li>
            </ul>
          </div>
    
          {/* Card 4 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <div className="text-blue-500 text-4xl mb-4"> 
              <MdDeveloperMode  />
            </div>
            <h3 className="text-2xl font-bold mb-3">Backend Development</h3>
            <p className="text-gray-600 mb-4">
            Scalable cloud infrastructure for your mobile apps
            </p>
            <ul className="text-gray-500 list-disc list-inside space-y-1">
              <li>Node.js/Python</li>
              <li>Firebase</li>
              <li>API development</li>
              <li>Database design</li>
            </ul>
          </div>
    
          {/* Card 5 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <div className="text-blue-500 text-4xl mb-4"> 
              <SiGoogleanalytics  />
            </div>
            <h3 className="text-2xl font-bold mb-3">App Analytics</h3>
            <p className="text-gray-600 mb-4">
             Data-driven insights to improve user engagement
            </p>
            <ul className="text-gray-500 list-disc list-inside space-y-1">
              <li>User behavior</li>
              <li>Crash reporting</li>
              <li>Performance metrics</li>
              <li>A/B testing</li>
            </ul>
          </div>
    
          {/* Card 6 */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-transform transform hover:-translate-y-2">
            <div className="text-blue-500 text-4xl mb-4"> 
              <MdDomainVerification  />
            </div>
            <h3 className="text-2xl font-bold mb-3">App Maintenance</h3>
            <p className="text-gray-600 mb-4">
             Keep your app updated and performing flawlessly
            </p>
            <ul className="text-gray-500 list-disc list-inside space-y-1">
              <li>Bug fixes</li>
              <li>OS updates</li>
              <li>Feature additions</li>
              <li>Performance tuning</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
          </div>
        </section>
    {/* mobile soliution end */}

       <section>
          <div className="container mx-auto">
             <div className="apps text-center py-6">
                <h4>OUR PROCESS</h4>
             <h1 className='text-4xl mb-2 font-bold  text-[#0063A5]'>How We Build Successful Apps</h1>
             <p className='text-[18px]'>A transparent, collaborative approach to mobile development</p>
           </div>
<div className="w-full bg-gray-50 py-16 px-6">
  <div className="max-w-6xl mx-auto relative flex gap-10">
    
    {/* Vertical line in the middle */}
    <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-[2px] bg-blue-200 transform -translate-x-1/2 z-0"></div>

    {/* Left Column */}
    <div className="flex-1 space-y-8 z-10">
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold text-blue-600 mb-2">Discovery</h2>
        <p className="text-gray-700">
         We start by understanding your business goals, target audience, and technical requirements through workshops and research.
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold text-blue-600 mb-2">Development</h2>
        <p className="text-gray-700">
          Our engineers build your app using best practices, with regular demos to keep you informed throughout the process.
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold text-blue-600 mb-2">Launch</h2>
        <p className="text-gray-700">
      We handle app store submission and ensure your app meets all guidelines for a smooth approval process.
        </p>
      </div>
    </div>

    {/* Right Column */}
    <div className="flex-1 space-y-8 z-10">
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold text-blue-600 mb-2">Design</h2>
        <p className="text-gray-700">
          Our designers create wireframes, prototypes, and pixel-perfect UI designs tailored to your brand and user needs.
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold text-blue-600 mb-2">Testing</h2>
        <p className="text-gray-700">
         We conduct rigorous QA testing across devices and scenarios to ensure flawless performance before launch.
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h2 className="text-xl font-semibold text-blue-600 mb-2">Growth</h2>
        <p className="text-gray-700">
         Post-launch, we provide analytics, updates, and optimization to help your app succeed long-term.
        </p>
      </div>
    </div>

  </div>
</div>
</div>
         </section>

        <section>
    <div className="container mx-auto">
        <div className="ready text-center">
        <h1 className='text-5xl font-bold text-[#0063A5] my-3'>Ready to Build Your Mobile App?</h1>
        <p className='text-[20px] font-medium'>Let's discuss how we can create a mobile experience that delights your users and grows your business.</p>
    <div className="flex justify-center items-center gap-8 mt-10">
  {/* Primary Button */}
  <a
    href="#"
    className="px-8 py-4 bg-blue-600 text-white font-semibold text-lg rounded-xl shadow-md 
               hover:bg-blue-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
  >
    Get Free Consultation
  </a>

  {/* Secondary Button */}
  <a
    href="#"
    className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold text-lg rounded-xl 
               hover:bg-blue-600 hover:text-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
  >
    View Our Portfolio
  </a>
</div>
          </div>
          </div>
      </section>


      {/* Design projects start */}
      <section>
 <section>
        <div className="UIUX py-10">
        <div className="container mx-auto">
                <div className="project-text text-center">
                <h3>OUR WORK</h3>
                <h1 className='text-3xl text-[#0063A5] font-bold '>Our Design Projects</h1>
                <p className='text-[16px] w-[600px] mx-auto py-2'>Explore our portfolio of successful UI/UX design implementations</p>
            </div>
   {/* slider */}
   <WebSlider2></WebSlider2>
    <div className="web-service container mx-auto">
       <div className="text-center my-12">
         <h3 className='text-3xl font-bold text-[#0063A5]  mt-10'>OUR DESIGN SERVICES</h3>
        <h2 className='text-2xl '>Comprehensive Mobile Solutions</h2>
        <p className='text-lg text-[#0063A5]'>End-to-end services to bring your mobile vision to life</p>
       </div>
         <div className="container mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6">
        {Design.map((design, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center mb-6">
              <div className="mb-4">{design.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800">{design.title}</h3>
            </div>

            <p className="text-gray-600 mb-5">{design.description}</p>

            <div className="flex flex-col gap-2 text-gray-700 font-medium">
              {design.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <FaCheck className="text-green-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
        </div>
        </div>
     </section>
      </section>
      {/* Design projects end */}

      {/* design process */}
       <section> 
    <div className="w-full bg-white py-16 px-6">
       <h2 className="text-sm md:text-base font-semibold tracking-[4px] text-[#0063A5] uppercase mb-3 text-center">
      Our Work Process
    </h2>
        <h1 className="text-center text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-4">
      How We <span className="text-[#00A3FF]">Build Success</span>
    </h1>
      <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
      A proven methodology that delivers exceptional results, ensuring every project achieves measurable impact and long-term success.
    </p>

      <div className="relative max-w-6xl mx-auto">
        {/* Line between steps (only for large screen, below slider) */}
        <div className="hidden lg:block absolute top-1/4 left-0 w-full h-[2px] bg-blue-200 -translate-y-1/2 z-0"></div>

        {/* Slider Section */}
        <WebProcess2></WebProcess2>
      </div>
    </div>
     </section>

           <section>
    <div className="container mx-auto pb-10">
    <div className="ready text-center">
    <h1 className='text-5xl font-bold text-[#0063A5] my-3'>Ready to Elevate Your User Experience?</h1>
    <p className='text-[20px] font-medium'>Let's create intuitive, beautiful experiences that your users will love and that drive business results.</p>
    <a
      href="#"
      className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300">
      Start Your Design Project
    </a>
        </div>
        </div>
    </section>
    </>
  )
}

export default WebDev