import React from 'react';   

function Contact (){

  return (
    <>  
    <section>
        <div className="contact-banner container mx-auto text-center py-20 bg-gray-100 mb-10">
            <h1 className='text-4xl mb-2 font-bold  text-[#0063A5]'>Get in Touch</h1>
            <p className='text-[18px]'>Have questions or want to discuss a project? We'd love to hear from you.</p>
            <div className="flex items-center justify-around ">
              <div className="contact-form w-[55%] mt-10  ">
                <div className=" px-6 flex justify-center ">
  <form className="  rounded-xl w-full max-w-3xl shadow-lg "> 

    {/* Name & Email */}
    <div className="flex flex-col md:flex-row gap-6 mb-6 ">
      <div className="w-full ">
        <label className="block text-gray-700 font-semibold mb-2">Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0063A5]"
        />
      </div>
      <div className="w-full">
        <label className="block text-gray-700 font-semibold mb-2">Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0063A5]"
        />
      </div>
    </div>

    {/* Phone & Message */}
    <div className="flex flex-col md:flex-row gap-6 mb-6">
      <div className="w-full md:w-1/2">
        <label className="block text-gray-700 font-semibold mb-2">Phone</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0063A5]"
        />
      </div>
      <div className="w-full md:w-1/2">
        <label className="block text-gray-700 font-semibold mb-2">Message</label>
        <textarea
          placeholder="Type your message"
          rows="3"
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0063A5]"
        ></textarea>
      </div>
    </div>

    {/* Submit Button */}
    <div className="text-center">
      <button
        type="submit"
        className="bg-[#0063A5] text-white font-bold px-6 py-2 rounded-md hover:bg-black transition-all duration-300 m-2"
      >
        Send Message
      </button>
    </div>
  </form>
</div>

              </div>
   <div className="Information w-full md:w-[35%] rounded-xl shadow-lg p-6 ">
  <h2 className="text-2xl font-semibold mb-4 text-gray-800">Contact Information</h2>
  <div className="flex flex-col gap-3 text-gray-700">
    <p className="flex items-center gap-2 hover:text-blue-600 transition-colors duration-300">
      <span className="font-medium">Email:</span> info@a2itltd.com
    </p>
    <p className="flex items-center gap-2 hover:text-blue-600 transition-colors duration-300">
      <span className="font-medium">Phone:</span> +1 (808) 301-5039
    </p>
    <p className="flex items-start gap-2 hover:text-blue-600 transition-colors duration-300">
      <span className="font-medium">Address:</span> 16192 Coastal Highway, Lewes, Delaware 19958
    </p>
    <p className="flex items-center gap-2 hover:text-blue-600 transition-colors duration-300">
      <span className="font-medium">Working Hours:</span> Sat-Thu, 9am-6pm
    </p>
  </div>
</div>

            </div>
        </div>
    </section> 
    </>
  )
}

export default Contact
