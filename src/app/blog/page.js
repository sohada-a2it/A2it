import React from 'react'; 
// import laptop from '../assets/laptop.avif';
// import blog1 from '../assets/blog1.avif';
// import blog2 from '../assets/blog2.avif';
// import blog3 from '../assets/blog3.avif';
// import blog4 from '../assets/blog4.avif';
// import blog5 from '../assets/blog5.avif';
// import blog6 from '../assets/blog6.avif';
// import blog7 from '../assets/blog7.avif';
// import blog8 from '../assets/blog8.avif';
// import blog9 from '../assets/blog9.avif';
// import blog10 from '../assets/blog10.avif';
// import blog11 from '../assets/blog11.avif';
import { SlCalender } from "react-icons/sl";
import { CiStopwatch } from "react-icons/ci";
import { FaArrowRight } from "react-icons/fa"; 

function Blog() {

  return (
    <> 
       <section>
        <div className="banner">
            <div className="container mx-auto text-center py-20">
            <h1 className='text-5xl font-bold text-[#0063A5]'>Tech Insights Blog</h1>
            <h2 className='text-[18px] font-medium w-[540px] mx-auto mt-6'>Treasure of Web & Mobile app design and development, Digital Marketing, SEO, Social Media Marketing, Graphics Design and Business Blogs.</h2>
            <div className="text-center mt-10">
            <a
                href="#"
                className="inline-block bg-gradient-to-r from-[#0063A5] to-[#00A5D9] text-white font-semibold 
                        px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:opacity-90 
                        transition-all duration-300 hover:-translate-y-1"
            >
                Explore Articles
            </a>
            </div>

            </div>
        </div>
       </section>
       <section>
        <div className="product bg-[#0063A5] py-6 mb-10">
            <div className="container mx-auto bg-[#ffff] rounded-lg ">
               <div className="flex justify-between items-center gap-8">
                <div className="product-left w-[50%]">
                <img className='rounded-lg' src="/images/laptop.avif" alt="" />
               </div>
               <div className="product-right w-[50%]">
                <h1 className='text-5xl font-bold text-[#0063A5] mb-4'>Why Product Strategy is the Hidden Hero of Successful App Launches</h1>
                <p className='text-xl font-medium w-[500px]'>Learn how decoupled eCommerce architectures provide greater flexibility and</p>
               <div className="flex  gap-6 mt-4">
                 <div className="flex items-center mt-4 text-gray-600">
                    <SlCalender />
                    <div className="ml-2">August 24, 2023</div>
                </div>
                <div className="flex items-center mt-4 text-gray-600">
                    <CiStopwatch  />
                    <div className="ml-2">7 min read</div>
                </div>
               </div>
                <div className="flex items-center mt-6 text-blue-600 font-semibold gap-2">
                    <a href="">Read on original site</a>
                <FaArrowRight />
                </div>

               </div>
               </div>
            </div>
        </div>
       </section>
       <section> 
        <div className="blog-details">
            <div className="container mx-auto flex flex-wrap justify-start gap-8 items-stretch">
  <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog11.avif" alt="" />
    <h3 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h3>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

  <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog10.avif" alt="" />
    <h3 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h3>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

                <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog9.avif" alt="" />
    <h2 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

                <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog8.avif" alt="" />
    <h2 className="text-xl font-bold px-4 text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

                <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog7.avif" alt="" />
    <h2 className="text-xl font-bold px-4 text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

                <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog6.avif" alt="" />
    <h2 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

                <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div> 
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog5.avif" alt="" />
    <h2 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

              <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog4.avif" alt="" />
    <h2 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

                <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog3.avif" alt="" />
    <h2 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

                <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog2.avif" alt="" />
    <h2 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

               <div
  className="blog-card mb-10 w-[23%] p-2 rounded-lg text-center flex flex-col justify-between"
  style={{
    boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    WebkitBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    MozBoxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
  }}
>
  {/* Upper part */}
  <div>
    <img className="rounded-lg w-full h-[250px] object-cover" src="/images/blog1.avif" alt="" />
    <h2 className="text-xl px-4 font-bold text-[#0063A5] break-words mt-4">
      TopMobileAppDevelopmentBlogstoFollowin2025
    </h2>
    <p className="text-[16px] px-4 font-medium mt-2">
      A curated list of top development blogs including Android Developers Blog, iOS Devf
    </p>
  </div>

  {/* Bottom part */}
  <div className="flex justify-between px-4 items-center mt-6 text-blue-600 font-semibold gap-2">
    <div className="flex items-center">
      <SlCalender /> <p>May 1</p>
    </div>
    <a className="flex items-center" href="">
      Read <FaArrowRight />
    </a>
  </div>
</div>

            </div>
        </div>
       </section>
       <section>
            <div className="bg-gray-50 py-10">
        <div className="stay container mx-auto text-center my-10 ">
            <h1 className='text-3xl font-bold text-[#0063A5]'>Stay Ahead with Our Insights</h1>
  <div className="max-w-2xl mx-auto text-center">
    <h2 className="text-3xl font-bold text-[#0063A5] mb-3 font-poppins">
      Get in Touch
    </h2>
    <p className="text-gray-600 mb-8">
      Enter your email and send us your message. We’d love to hear from you!
    </p>

            {/* Email + Message + Button */}
            <form className="flex flex-col gap-4 sm:gap-5 sm:flex-row items-center justify-center">
            {/* Email Input */}
            <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 px-5 py-3 border border-gray-300 rounded-full 
                        focus:ring-2 focus:ring-[#0063A5] focus:border-transparent 
                        outline-none shadow-sm transition duration-200"
                required
            />

            {/* Message Input */}
            <input
                type="text"
                placeholder="Write your message..."
                className="w-full sm:flex-1 px-5 py-3 border border-gray-300 rounded-full 
                        focus:ring-2 focus:ring-[#0063A5] focus:border-transparent 
                        outline-none shadow-sm transition duration-200"
            />

            {/* Send Button */}
            <button
                type="submit"
                className="bg-[#0063A5] text-white font-semibold px-8 py-3 rounded-full 
                        hover:bg-[#004d80] shadow-md hover:shadow-lg transition-all duration-300"
            >
                Send Message
            </button>
            </form>
        </div>
        </div>


            <p className='text-center'>We respect your privacy. No spam, ever.</p>
        </div>
       </section> 
    </>
  )
}

export default Blog
