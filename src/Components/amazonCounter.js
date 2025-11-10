 "use client"
import React from 'react'
import CountUp from 'react-countup';
function amazonCounter() {
  return (
 <section className="py-16 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* Counter 1 */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-purple-600 mb-2">
          <CountUp end={30} duration={2} />%
        </h2>
        <p className="text-gray-700 font-semibold text-center">Average Sales Increase</p>
      </div>

      {/* Counter 2 */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-purple-600 mb-2">
         <CountUp end={9.9} duration={2} />%
        </h2>
        <p className="text-gray-700 font-semibold text-center">Inventory Accuracy</p>
      </div>

      {/* Counter 3 */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-purple-600 mb-2">
          <CountUp end={98} duration={2} />%
        </h2>
        <p className="text-gray-700 font-semibold text-center">Customer Satisfaction</p>
      </div>

      {/* Counter 4 */}
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center">
        <h2 className="text-5xl font-extrabold text-purple-600 mb-2">
          <CountUp end={50} duration={2} />+
        </h2>
        <p className="text-gray-700 font-semibold text-center">Countries Reached</p>
      </div>

    </div>
  </div>
</section>

  )
}

export default amazonCounter
