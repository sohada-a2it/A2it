 
import UnlockSlider from "@/Components/unlockSlider"
import { MdOutlineWatchLater, MdOutlineEmail, MdOutlineSmartButton } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { CiLocationOn, CiChat1, CiUser } from "react-icons/ci";
import { AiOutlineTeam } from "react-icons/ai";
import { FaRegStar } from "react-icons/fa"; 

export default function About() {
  return (
    <>
      {/*Banner Section start*/}
      <section>
       <section className="py-24 bg-[#f8fafd]">
       <div className="container mx-auto px-6 text-center">
    
    {/* Heading */}
    <div className="max-w-3xl mx-auto mb-16">
      <h1 className="text-5xl font-bold font-poppins text-[#0063A5] mb-6">
        About A2IT
      </h1>
      <p className="text-lg text-gray-700">
        Pioneering technology solutions with a human touch. We bridge the gap 
        between cutting-edge innovation and real-world business needs.
      </p>
    </div>

    {/* Image Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
      
      {/* Left Column */}
      <div className="space-y-8">
        <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
          <img
            src="/images/about1.png"
            alt="about1"
            width={600}
            height={400}
            className="w-full h-auto object-cover rounded-xl"
            />
        </div>
        <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
          <img
            src="/images/about3.png"
            alt="about3"
            width={400}
            height={300}
            className="w-full h-auto object-cover rounded-xl"
            />
        </div>
      </div>

      {/* Right Column */}
      <div className="space-y-8">
        <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
          <img
            src="/images/about2.jpg"
            alt="about2"
            width={400}
            height={300}
            className="w-full h-auto object-cover rounded-xl"
          />
        </div>
        <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
          <img
            src="/images/about4.jpg"
            alt="about4"
            width={500}
            height={350}
            className="w-full h-auto object-cover rounded-xl"
            />
        </div>
      </div>

    </div>
       </div>
       </section>
       {/*Banner Section end*/}

    {/* about part start */}
   <section>
    <div className="bg-[#f0f5fa] py-24 px-6">
  <div className="container mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">

    {/* Our Mission Card */}
    <div className="lg:w-1/3 bg-gradient-to-br from-[#0063A5] to-[#0081D5] p-8 rounded-2xl shadow-xl transform transition-transform duration-500 hover:-translate-y-3 hover:shadow-2xl">
      <div className="flex justify-center mb-6">
        <div className="bg-white text-[#0063A5] w-16 h-16 flex items-center justify-center rounded-full shadow-md text-2xl">
          🚀
        </div>
      </div>
      <h2 className="text-3xl font-bold text-center text-white border-b-2 border-[#00B0F0] pb-2 mb-4">
        Our Mission
      </h2>
      <h3 className="text-xl font-semibold text-center text-white mb-4">
        Setting growth with technology
      </h3>
      <p className="text-white text-justify leading-relaxed">
        We believe that the right technology partnership can be transformative. 
        Our mission is to serve as trusted advisors who understand both the complex 
        technology landscape and the unique challenges facing our clients, creating 
        connections that drive growth and innovation.
      </p>
    </div>

    {/* Who We Are Card */}
    <div className="lg:w-2/3 bg-gradient-to-br from-[#0072C6] to-[#0090FF] p-8 rounded-2xl shadow-xl transform transition-transform duration-500 hover:-translate-y-3 hover:shadow-2xl">
      <div className="flex justify-center mb-6">
        <div className="bg-white text-[#0072C6] w-16 h-16 flex items-center justify-center rounded-full shadow-md text-2xl">
          🏢
        </div>
      </div>
      <h2 className="text-3xl font-bold text-center text-white border-b-2 border-[#00B0F0] pb-2 mb-4">
        Who We Are
      </h2>
      <h3 className="text-xl font-semibold text-center text-white mb-4">
        Founded by industry veterans
      </h3>
      <p className="text-white text-justify leading-relaxed">
        With decades of combined experience across software development, enterprise IT, 
        cybersecurity, and business consulting, A2IT was born from a simple observation: 
        the technology marketplace is vast and complex, and businesses need expert guidance 
        to navigate it effectively.
      </p>
    </div>
  </div>
</div>
   </section>
    {/* about part end */}

      </section>
      {/* Values Section start*/}
      <section className="value bg-[#F3F3FD] py-20">
        <div className="container mx-auto">
          <h1 className="text-4xl text-[#0063A5] font-bold mb-2 text-center">
            Values That Set Us Apart
          </h1>
          <p className="text-[18px] text-center">
            The principles that guide our work and define our culture
          </p>

          {/* two column layout */}
          <div className="value-details flex justify-around mt-10 gap-10 items-center">
            {/* left side */}
            <div className="detailspart1 w-[45%] space-y-4">
              <ValueCard
                icon={<CiUser className="w-[40px] h-[40px]" />}
                title="User-Focused Solution"
                points={[
                  "We create intuitive digital solutions by deeply understanding user needs through research and testing.",
                  "Our human-oriented design ensures seamless experiences.",
                  "By integrating feedback, we minimize risk and maximize adoption.",
                ]}
              />
              <ValueCard
                icon={<MdOutlineWatchLater className="w-[40px] h-[40px]" />}
                title="Agile, Timely Delivery"
                points={[
                  "We adopt agile methods to meet quality and deadlines.",
                  "Timely delivery accelerates your market growth.",
                  "Our risk management ensures project success.",
                ]}
              />
              <ValueCard
                icon={<AiOutlineTeam className="w-[40px] h-[40px]" />}
                title="Skilled and Collaborative Team"
                points={[
                  "Our diverse experts solve challenges creatively.",
                  "We stay updated with emerging trends.",
                  "Solutions are scalable and future-ready.",
                ]}
              />
            </div>

            {/* right side */}
            <div className="detailspart2 w-[45%] space-y-4">
              <ValueCard
                icon={<CiChat1 className="w-[40px] h-[40px]" />}
                title="Open Communication"
                points={[
                  "We prioritize open dialogue and transparency.",
                  "Clear communication builds trust and collaboration.",
                  "Transparency ensures lasting partnerships.",
                ]}
              />
              <ValueCard
                icon={<FaRegStar className="w-[40px] h-[40px]" />}
                title="Innovative Excellence"
                points={[
                  "We thrive on innovation and creativity.",
                  "Blend cutting-edge trends with strategy.",
                  "Delivering designs that stand at excellence.",
                ]}
              />
              <ValueCard
                icon={<MdOutlineSmartButton className="w-[40px] h-[40px]" />}
                title="Smart Solutions, Real Impact"
                points={[
                  "We build intelligent, result-oriented solutions.",
                  "Combining innovation with strategy for impact.",
                  "Delivering measurable value to businesses.",
                ]}
              />
            </div>
          </div>
        </div>
      </section>
       {/* Values Section end*/}

      {/* Unlock Slider  start*/}
 <section>
  <div className="unlock-left p-10">
    <h2 className="text-3xl font-bold font-poppins mb-2 text-[#0063A5] text-center">
      Unlock Your Software Development Capabilities With Us
    </h2>
    <p className="text-[16px] text-center mx-auto">
      A2IT empowers your vision with specialized teams proficient in:
    </p>

    <div className="unlock-slider mt-16 slider-wrapper">
     {/* slider */}
          <UnlockSlider />
    </div>

    <div className="unlock-button mt-6 text-center">
      <a href="#" className="inline-block px-6 py-3 bg-[#0063A5] text-white font-semibold rounded-lg shadow-md hover:bg-[#004d80] transition duration-300">
        Contact Us</a>
    </div>
  </div>
</section>
      {/* Unlock Slider  end*/}


      {/* 🌟 Contact Form */}
      <section className="form mt-8">
        <div className="container mx-auto bg-[#0063A5] rounded-lg p-10 flex justify-around items-center text-white">
          <div className="form-left w-[45%] text-center">
                <img
      src="/images/contact1.png"
      alt="contact"
      width={400}    
      height={300}   
      className="rounded-lg mx-auto"
    />
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-[16px] w-[400px] mx-auto">
              Get in touch with our team to discuss how we can help you achieve
              your technology goals.
            </p>

            <div className="contact-info mt-6 space-y-3 text-center">
              <div className="flex justify-center items-center gap-2">
                <MdOutlineEmail className="text-xl" /> info@a2itltd.com
              </div>
              <div className="flex justify-center items-center gap-2">
                <IoCallOutline className="text-xl" /> +880 1846-937397
              </div>
              <div className="flex justify-center items-center gap-2">
                <CiLocationOn className="text-2xl" /> Dhaka, Bangladesh
              </div>
            </div>
          </div>

          <div className="form-right w-[45%]">
            <div className="bg-white rounded-2xl p-8 text-gray-700 shadow-lg">
              <h2 className="text-3xl font-bold text-center text-[#0063A5] mb-2">
                Get in Touch
              </h2>
              <form className="space-y-6">
                <Input label="Name" id="name" type="text" placeholder="Enter your name" />
                <Input label="Email" id="email" type="email" placeholder="Enter your email" />
                <div>
                  <label htmlFor="message" className="block font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows="5"
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0063A5] outline-none"
                  ></textarea>
                </div>
                <div className="text-center">
                  <button
                    type="submit"
                    className="bg-[#0063A5] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#004d80] transition duration-300"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
 
const ValueCard = ({ icon, title, points }) => (
  <div
    className="p-8 rounded-lg h-[280px]"
    style={{
      boxShadow: "0px 1px 3px 2px rgba(79,78,78,0.75)",
    }}
  >
    <div className="value-icon flex items-center gap-2 mb-4 text-[#00B0F0]">
      {icon}
      <p className="text-2xl font-bold">{title}</p>
    </div>
    <ul className="list-disc ml-8 text-[16px] text-justify">
      {points.map((p, i) => (
        <li key={i}>{p}</li>
      ))}
    </ul>
  </div>
);

const Input = ({ label, id, type, placeholder }) => (
  <div>
    <label htmlFor={id} className="block font-medium mb-2">
      {label}
    </label>
    <input
      type={type}
      id={id}
      placeholder={placeholder}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0063A5] outline-none"
    />
  </div>
);
