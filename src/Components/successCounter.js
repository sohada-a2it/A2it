"use client"
import React from 'react'
import CountUp from 'react-countup';
function successCounter() {
  return (
 <section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-3 gap-6">
      
      {/* Counter 1 */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-purple-600 mb-2">
          <CountUp end={30} duration={2} />%
        </h2>
        <p className="text-gray-700 font-semibold text-center">Increase in Sales</p>
      </div> 

      {/* Counter 2 */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-purple-600 mb-2">
          <CountUp end={98} duration={2} />%
        </h2>
        <p className="text-gray-700 font-semibold text-center">Customer Satisfaction</p>
      </div> 

      {/* Counter 3 */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-purple-600 mb-2">
          <CountUp end={50} duration={2} />%
        </h2>
        <p className="text-gray-700 font-semibold text-center">COperational Efficiency</p>
      </div> 

    </div>
  </div>
</section>

  )
}

export default successCounter
