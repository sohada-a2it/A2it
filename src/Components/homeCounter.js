"use client"
import React from "react";
import CountUp from "react-countup";
import clsx from "clsx";

function HomeCounter() {
  const counters = [
    { number: 5, title: "Years of Excellence", desc: "Delivering premium solutions with cutting-edge technology.", color: "from-[#6a11cb] to-[#2575fc]" },
    { number: 200, title: "Successful Projects", desc: "Innovative solutions tailored to client needs.", color: "from-[#00c6ff] to-[#0072ff]" },
    { number: 100, title: "Happy Clients", desc: "Building lasting relationships with our partners.", color: "from-[#f7971e] to-[#ffd200]" },
    { number: 50000, title: "Lines of Code", desc: "Crafting clean, scalable, and maintainable solutions.", color: "from-[#43e97b] to-[#38f9d7]" },
  ];

  return (
    <div className="relative py-20 bg-gradient-to-b from-[#f8fbff] via-[#edf6ff] to-[#dbeeff] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-gradient-to-r from-[#007bff33] to-[#00e1ff22] blur-[180px] rounded-full opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {counters.map((item, index) => (
            <div
              key={index}
              className={clsx(
                "bg-white/70 backdrop-blur-md rounded-2xl shadow-xl hover:shadow-2xl",
                "transform transition-all duration-500 hover:-translate-y-2 border border-white/30 p-8"
              )}
            >
              <div className="relative w-[90px] h-[90px] mx-auto mb-6 rounded-full flex items-center justify-center shadow-lg">
                <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.color} p-[3px]`}>
                  <div className="w-full h-full bg-white rounded-full"></div>
                </div>
                <div className="relative bg-white/60 backdrop-blur-md w-[80px] h-[80px] rounded-full flex items-center justify-center">
                  <h2 className="text-4xl font-extrabold text-[#0b1a2b] drop-shadow-sm">
                    <CountUp end={item.number} duration={2} />+
                  </h2>
                </div>
              </div>

              <h3 className="text-[20px] font-bold text-center text-[#0b1a2b] mb-3">{item.title}</h3>
              <p className="text-[16px] text-gray-600 text-center leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomeCounter;
