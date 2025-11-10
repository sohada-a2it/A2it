"use client"
import React, { useState } from 'react';  
import Slider from "react-slick"; 
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { GiFlatPlatform } from "react-icons/gi";
import { SiAltiumdesigner } from "react-icons/si";
import { FaCheck } from "react-icons/fa"; 
import CountUp from 'react-countup';
import { IoCodeSlash } from "react-icons/io5";
import { CiMobile1 } from "react-icons/ci";
import { FaOpencart } from "react-icons/fa";
import { FaLayerGroup } from "react-icons/fa";
import { CgWebsite } from "react-icons/cg";
function webSlider2() {
          const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    speed: 500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };
        const [expanded, setExpanded] = useState(null); 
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
          img: "/images/feature11.jpeg",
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
          img:"/images/feature12.jpeg",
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
          img:"/images/feature14.jpeg",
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
          img: "/images/feature1.jpeg",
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
  return (
    <div>
             <Slider {...settings}>
      {cards.map((card) => (
        <div key={card.id} className="p-6">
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
    </div>
  )
}

export default webSlider2
