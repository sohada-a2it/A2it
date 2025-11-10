
"use client" 
import React, { Component, useState } from "react";
import Slider from "react-slick";
import { GiFlatPlatform } from "react-icons/gi";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


const Portfolio=()=> { 
      const [expanded, setExpanded] = useState(null);
      const [expanded2, setExpanded2] = useState(null);
        const cards = [
    {
      id: 1,
      title: "E-Commerce Platform",
      img: "/images/feature11.jpeg",
      desc: "A full-featured e-commerce platform with advanced analytics and inventory management.",
      techTitle: "Technologies Used",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      performance: [
        { label: "Concurrent Users", value: "10K+" },
        { label: "Revenue Generated", value: "$2M+" },
      ],
    },
    {
      id: 2,
      title: "FitTrack Mobile App",
      img: "/images/feature13.jpeg",
      desc: "A comprehensive fitness tracking mobile application with AI-powered workout recommendations.",
      techTitle: "Mobile App (Technologies Used)",
      technologies: ["React Native", "Firebase", "TensorFlow", "Express.js"],
      performance: [
        { label: "Downloads", value: "50K+" },
        { label: "App Store Rating", value: "4.6" },
      ],
    },
    {
      id: 3,
      title: "Business Analytics Dashboard",
      img: "/images/feature12.jpeg",
      desc: "An enterprise-level analytics dashboard providing real-time insights and data visualization.",
      techTitle: "Web Development (Technologies Used)",
      technologies: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      performance: [
        { label: "Faster Reporting", value: "75%" },
        { label: "Revenue Generated", value: "$2M+" },
      ],
    },
    {
      id: 4,
      title: "AI Chat Interface",
      img: "/images/feature14.jpeg",
      desc: "An intelligent chatbot interface with natural language processing and context awareness.",
      techTitle: "AI/ML (Technologies Used)",
      technologies: ["React", "OpenAI API", "WebSocket", "Redis"],
      performance: [
        { label: "User Satisfaction", value: "92%" },
        { label: "Daily Conversations", value: "1K+" },
      ],
    },
    {
      id: 5,
      title: "Photo Detection App",
      img: "/images/feature11.jpeg",
      desc: "An AI-powered photo detection application that identifies objects and scenes in images.",
      techTitle: "AI/ML (Technologies Used)",
      technologies: ["React", "OpenAI API", "WebSocket", "Redis"],
      performance: [
        { label: "Daily Scans", value: "1K+" },
        { label: "Revenue Generated", value: "$2M+" },
      ],
    },
    {
      id: 6,
      title: "Corporate Design System",
      img: "/images/feature12.jpeg",
      desc: "A comprehensive design system and component library for enterprise applications.",
      techTitle: "UI/UX (Technologies Used)",
      technologies: ["Figma", "Storybook", "React", "TypeScript"],
      performance: [
        { label: "Faster Development", value: "60%" },
        { label: "Reusable Components", value: "100%" },
      ],
    },
    {
      id: 7,
      title: "FinTech Trading Platform",
      img: "/images/feature15.jpeg",
      desc: "A real-time trading platform with advanced charting and portfolio management features.",
      techTitle: "Web Development (Technologies Used)",
      technologies: ["React.js", "WebSocket", "Chart.js", "Node.js"],
      performance: [
        { label: "Daily Trading Volume", value: "$100M+" },
        { label: "Data Latency", value: "100ms" },
      ],
    },
    {
      id: 8,
      title: "eCommerce Development Solutions",
      img: "/images/feature9.jpeg",
      desc: "Custom eCommerce development tailored to your business needs with integrated payments, inventory, and SEO tools.",
      techTitle: "eCommerce Development (Technologies Used)",
      technologies: ["Shopify", "WooCommerce", "Magento", "React"],
      performance: [
        { label: "Customer Growth", value: "120%" },
        { label: "Conversion Rate Increase", value: "30%" },
      ],
    },
    {
      id: 9,
      title: "SEO / SEM / PPC / Social Media Marketing",
      img: "/images/feature10.jpeg",
      desc: "Data-driven digital marketing services to boost traffic, conversions, and brand awareness.",
      techTitle: "Digital Marketing (Technologies Used)",
      technologies: ["Google Ads", "Meta Ads", "SEMRush", "Ahrefs"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
  ];
  const card2 = [
     {
      id: 10,
      title: "Commercial Tyre",
      img: "/images/feature15.jpeg",
      desc: "A specialized platform for managing commercial tyre sales, distribution, and service tracking.",
      techTitle: "Web Development(Technologies Used)",
      technologies: ["Google Ads", "Meta Ads", "SEMRush", "Ahrefs"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 11,
      title: "Asian Import Export",
      img: "/images/feature3.jpeg",
      desc: "A business management and e-commerce solution for import-export operations across Asia.",
      techTitle: "Digital Marketing (Technologies Used)",
      technologies: ["Google Ads", "Meta Ads", "SEMRush", "Ahrefs"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 12,
      title: "Best E-bike",
      img:" /images/feature5.jpeg",
      desc: "A mobile app to track e-bike performance, battery usage, and GPS navigation.",
      techTitle: "obile App(Technologies Used)",
      technologies: ["Google Ads", "Meta Ads", "SEMRush", "Ahrefs"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 13,
      title: "Best Gym Instrument",
      img: "/images/feature2.jpeg",
      desc: "A mobile app for gym equipment tracking, maintenance schedules, and fitness tips.",
      techTitle: "Mobile App(Technologies Used)",
      technologies: ["ReactNative", "Expo", "SQLite"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 14,
      title: "Commercial Tyre UI/UX",
      img: "/images/feature7.jpeg",
      desc: "UI/UX design for a tyre management and e-commerce system, focusing on user-friendly dashboards and checkout flow.",
      techTitle: "UI/UX Design(Technologies Used)",
      technologies: ["Figma", "Adobe XD",],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 15,
      title: "SwiftShip Tracking",
      img:"/images/feature3.jpeg",
      desc: "A mobile app for real-time shipment tracking, notifications, and delivery management.",
      techTitle: "Mobile App(Technologies Used)",
      technologies: ["Google Ads", "Meta Ads", "SEMRush", "Ahrefs"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 16,
      title: "Jute Boutique",
      img: "/images/feature6.jpeg",
      desc: "A sustainable fashion e-commerce brand design system focused on jute-based products.",
      techTitle: "UI/UX Design(Technologies Used)",
      technologies: ["Figma", "Canva",],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 17,
      title: "Asian Import Export",
      img: "/images/feature4.jpeg",
      desc: "E-commerce platform for import-export businesses to manage products, sales, and logistics.",
      techTitle: "eCommerce Development(Technologies Used)",
      technologies: ["Shopify", "Next.js",],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 18,
      title: "Best E-bike",
      img: "/images/feature5.jpeg",
      desc: "E-commerce store for electric bikes with integrated payment and shipping solutions.",
      techTitle: "Digital Marketing (Technologies Used)",
      technologies: ["Woo Commerce", "React"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    },
     {
      id: 19,
      title: "Best Gym Instrument",
      img: "/images/feature3.jpeg",
      desc: "An online store for gym equipment and fitness accessories with inventory management.",
      techTitle: "Digital Marketing (Technologies Used)",
      technologies: ["Magneto", "React", "Node.js"],
      performance: [
        { label: "Organic Traffic", value: "2X" },
        { label: "Return on Ad Spend", value: "5X" },
      ],
    }, 
  ]

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    arrows:true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };
  const settings2 = {
      rtl: true,
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };
  return (
    <>  
    <section>
        <div className="portfolio-banner container mx-auto py-10">
            <h1 className='text-4xl font-bold text-[#0063A5] text-center'>Our Portfolio</h1>
            <p className='text-[18px] font-medium text-center my-2'>Where innovation meets execution - explore our successful projects</p>
            <div className="flex items-center justify-center mt-4">
  <div className="flex flex-wrap gap-4">
    <a
      href="#"
      className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition-colors duration-300"
    >
      Start a project
    </a>
    <a
      href="#"
      className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow hover:bg-gray-300 transition-colors duration-300"
    >
      Learn About us
    </a>
  </div>
</div>

        </div>
    </section>
    <section>
        <div className="container mx-auto my-10">
            <div className="Featured text-center">
            <h1 className='text-4xl font-bold text-[#0063A5]'>Featured Work</h1>
            <p className='text-[18px] font-medium text-center my-2'>Discover our diverse range of projects across multiple industries</p>
        </div>
        <div className="portfolio-slider1 mb-[100px]">
    <Slider {...settings}>
      {cards.map((card) => (
        <div key={card.id} className="p-6  mt-10">
          <div
            className="bg-[#EFEDFB] rounded-lg flex flex-col items-center gap-3 min-h-[520px] shadow-md transition-all"
            style={{
              boxShadow: "-1px -1px 7px 6px rgba(224,216,216,1)",
            }}
          >
            {/* Image */}
            <div className="card-image">
              <img
                src={card.img}
                alt={card.title}
                className="rounded-lg w-[415px] h-[300px] p-3 object-cover"
              />
            </div>

            {/* Card Text */}
            <div className="card-text mb-4 flex flex-col items-start">
              <div className="flex items-center gap-2">
                <GiFlatPlatform className="pl-6 text-[60px] text-[#0063A5]" />
                <h1 className="text-xl text-black font-semibold">
                  {card.title}
                </h1>
              </div>

              <p className="text-[16px] text-black w-[400px] px-6">
                {card.desc}
              </p>

              {/* Hidden details */}
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  expanded === card.id
                    ? "max-h-[800px] opacity-100 mt-4"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 flex flex-col gap-3">
                  <h3 className="p-1 font-bold text-[#000] text-lg pt-4 border-t-2">
                    {card.techTitle}:
                  </h3>
                  <div className="flex flex-wrap gap-3 p-1">
                    {card.technologies.map((tech) => (
                      <p
                        key={tech}
                        className="bg-white text-[#0063A5] px-2 py-1 rounded-lg font-bold"
                      >
                        {tech}
                      </p>
                    ))}
                  </div>

                  <div className="performance">
                    <h3 className="p-1 font-bold text-[#000] text-lg mt-4">
                      Performance:
                    </h3>
                    <div className="status flex gap-10 flex-wrap">
                      {card.performance.map((p, i) => (
                        <div key={i}>
                          <h1 className="text-[#0063A5] text-[22px] font-bold">
                            {p.value}
                          </h1>
                          <p className="text-[16px] text-black">{p.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Toggle button */}
              <button
                onClick={() =>
                  setExpanded(expanded === card.id ? null : card.id)
                }
                className="text-white bg-[#0063A5] font-bold border-2 rounded p-2 mt-4 hover:bg-black hover:text-white cursor-pointer mx-6 transition-all"
              >
                {expanded === card.id ? "Hide Details" : "View Details"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </Slider>
    <Slider {...settings2}>
      {card2.map((card2) => (
        <div key={card2.id} className="p-6  mt-10">
          <div
            className="bg-[#EFEDFB] rounded-lg flex flex-col items-center gap-3 min-h-[520px] shadow-md transition-all"
            style={{
              boxShadow: "-1px -1px 7px 6px rgba(224,216,216,1)",
            }}
          >
            {/* Image */}
            <div className="card-image">
              <img
                src={card2.img}
                alt={card2.title}
                className="rounded-lg w-[415px] h-[300px] p-3 object-cover"
              />
            </div>

            {/* Card Text */}
            <div className="card-text mb-4 flex flex-col items-start">
              <div className="flex items-center gap-2">
                <GiFlatPlatform className="pl-6 text-[60px] text-[#0063A5]" />
                <h1 className="text-xl text-black font-semibold">
                  {card2.title}
                </h1>
              </div>

              <p className="text-[16px] text-black w-[400px] px-6">
                {card2.desc}
              </p>

              {/* Hidden details */}
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${
                  expanded2 === card2.id
                    ? "max-h-[800px] opacity-100 mt-4"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 flex flex-col gap-3">
                  <h3 className="p-1 font-bold text-[#000] text-lg pt-4 border-t-2">
                    {card2.techTitle}:
                  </h3>
                  <div className="flex flex-wrap gap-3 p-1">
                    {card2.technologies.map((tech) => (
                      <p
                        key={tech}
                        className="bg-white text-[#0063A5] px-2 py-1 rounded-lg font-bold"
                      >
                        {tech}
                      </p>
                    ))}
                  </div>

                  <div className="performance">
                    <h3 className="p-1 font-bold text-[#000] text-lg mt-4">
                      Performance:
                    </h3>
                    <div className="status flex gap-10 flex-wrap">
                      {card2.performance.map((p, i) => (
                        <div key={i}>
                          <h1 className="text-[#0063A5] text-[22px] font-bold">
                            {p.value}
                          </h1>
                          <p className="text-[16px] text-black">{p.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Toggle button */}
              <button
                onClick={() =>
                  setExpanded2(expanded2 === card2.id ? null : card2.id)
                }
                className="text-white bg-[#0063A5] font-bold border-2 rounded p-2 mt-4 hover:bg-black hover:text-white cursor-pointer mx-6 transition-all"
              >
                {expanded2 === card2.id ? "Hide Details" : "View Details"}
              </button>
            </div>
          </div>
        </div>
      ))}
    </Slider>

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
    </>
  )
}

export default Portfolio
