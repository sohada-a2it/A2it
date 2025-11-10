import HomeSlider1 from "@/Components/homeSlider1"
import HomeSlider2 from "@/Components/homeSlider2"
import HomeSlider3 from "@/Components/homeSlider3"
import HomeCounter from "@/Components/homeCounter"
// import HomeGallery from "@/Components/homeGallery"
import { CiFacebook, CiInstagram, CiLinkedin } from "react-icons/ci";  
const Home = () => {
  return (
    <div>
    {/* Banner part start */}
      <div className="absolute top-0 left-0 w-full z-50"> 
      </div>
      <section id="banner relative banner-content w-full h-[400px] z-0">
        <div className="relative w-full py-[280px] overflow-hidden" >
  {/* Two-color background */}
  <div
    className="absolute inset-0"
    style={{
      background: "linear-gradient(90deg, #ffff 47%, #0063A5 40%)",
    }}>
  </div>
  {/* Banner content */}
  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex justify-center items-center w-full px-4 container mx-auto py-[100px]">
    {/* Left image */}
    <div className="w-[50%] flex justify-center">
      <img src="/images/marketing.png" alt="banner" className="w-[80%]" />
    </div>

    {/* Right text content */}
    <div className="w-[50%] text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-black mb-4 text-white">
        Seamless E-commerce Services
      </h1>
      <p className="text-[18px] mb-6 text-white">
        Amazon, eBay, Alibaba, affiliate business solutions
      </p>

      <div className="flex justify-center">
        <div className="bg-[#00B0F0] rounded-full px-10 py-4 mr-4 hover:bg-[#fff] hover:text-black text-white pointer">
          <a href="#">Get Started</a>
        </div>
        <div className="border-2 border-[#00B0F0] text-white rounded-full px-10 py-4 hover:bg-[#00B0F0] hover:text-white text-purple-500 pointer">
          <a href="#">Learn More</a>
        </div>
      </div>
    </div>
  </div>
</div>
</section>
{/* Banner Part end */}

{/* about part start */}
  <section>
      <div className='bg-[#F5F5FF] py-10'>
      <div className="about container mx-auto flex justify-around items-center">
      <div className="left mt-10 w-[40%] text-gray-800">
      <h2 className="text-5xl font-bold mb-6 text-[#0063A5]">What is A2IT?</h2>

    <p className="text-[18px] leading-8">
      <span className="block mb-6 w-[90%] text-gray-700">
        <strong>A2IT</strong>, the love of business, is a service provider made up of 
        business-minded, well-focused young IT professionals.
      </span>We deliver high-quality, fast, and reliable services — always keeping our
      customers’ needs at the heart of every project. Our professional teams in 
      <span className="font-semibold text-[#0063A5]"> Web Development</span>, 
      <span className="font-semibold text-[#0063A5]"> Programming</span>, 
      <span className="font-semibold text-[#0063A5]"> Design</span>, and 
      <span className="font-semibold text-[#0063A5]"> Marketing</span> create 
      clean, unique, and impactful work you’ll absolutely love.
    </p>

  <div className="about-icon flex gap-4 mt-6">
    <a className="text-3xl p-3 rounded-lg text-white bg-[#0063A5] transition-all duration-300 
                 hover:bg-white hover:text-[#0063A5] hover:border hover:border-[#0063A5]
                 shadow-md hover:shadow-lg" href="https://www.facebook.com" target="_blank"rel="noopener noreferrer"><CiFacebook /></a>

    <a className="text-3xl p-3 rounded-lg text-white bg-[#0063A5] transition-all duration-300 
                 hover:bg-white hover:text-[#E4405F] hover:border hover:border-[#E4405F]
                 shadow-md hover:shadow-lg" href="https://www.instagram.com" target="_blank" rel="noopener noreferrer"><CiInstagram /></a>

    <a className="text-3xl p-3 rounded-lg text-white bg-[#0077B5] transition-all duration-300 
                 hover:bg-white hover:text-[#0077B5] hover:border hover:border-[#0077B5]
                 shadow-md hover:shadow-lg" href="https://www.linkedin.com"target="_blank"rel="noopener noreferrer"><CiLinkedin /></a>
                 </div>
    </div>
    {/* Slider */}
     <div className="slider w-[40%]">
     <HomeSlider1></HomeSlider1>    
      </div>
      </div>
      </div>
  </section>
  {/* About part end */}

  {/* service part start */}
  <section>
    <div className="service my-[50px] container mx-auto ">
    <div className="service-content text-center">
    <h2 className='text-4xl mb-4 text-[#0063A5] font-bold'>Our Services</h2>
     <p className='text-[18px] mb-10'>Comprehensive digital solutions tailored to elevate your business to new heights</p>
    </div>
     {/* slider */}
    <div className="service-card w-[100%]">
     <HomeSlider2></HomeSlider2>
    </div>
    </div>
    </section>
    {/* service part end */}
     

    {/* Client part start */}
      <section>
        <div className="bg-[#EFEDFB] py-12">
        <div className="clients text-center text-[50px]"> 
          <h2 className='text-4xl font-bold text-[#0063A5] mb-2'>Our clients</h2>  
          <p className=' text-[20px] mb-10'>Reflects our expertise </p>
          </div>
          <div className="client-slider">
          <HomeSlider3></HomeSlider3>
          </div>
          </div>
      </section>
    {/* Client part end */}

   {/* counter part start */}
    <section>
      <div className="mb-[40px]">
      <HomeCounter></HomeCounter>
      </div>
    </section>
    {/* counter part end */}

    {/* Gallery part start */}
    <section>
        <div className="galley bg-[#F5F4FA] my-[50px] text-center py-10">
            <div className="gallery-details  container mx-auto ">
                <h2 className='text-4xl'>Our Company Gallery</h2>
                <p className='text-[20px] mt-2  mb-6'>Explore our comprehensive IT services through our company gallery.</p>
            {/* <HomeGallery></HomeGallery> */}
            </div>
        </div>
    </section>
     {/* Gallery part end */}

            {/* <section>
                <div className="bg-[#0063A5] overflow-hidden" 
                >
                    <div className="team container mx-auto text-center py-10 mt-[30px]">
                    <h1 className='text-4xl text-white'>MEET OUR EXPERT TEAM</h1>
                    <h2 className='text-[20px] mt-[20px] mb-[30px] text-white w-[644px] text-center inline-block'>Meet our talented team of developers, designers, and tech experts who bring innovation, expertise, and dedication to every project</h2>
           <div className="team-section mt-10 flex">  
        <div className="team-card bg-white mx-3 p-4 rounded-lg shadow-md gap-2">
          <img
            src={TeamMember1}
            className="w-full h-[200px] rounded-lg object-cover"
            alt="Sophia Williams"
          />
          <div className="team-details">
            <h1 className="text-2xl mt-2 mb-1 font-bold">Sophia Williams</h1>
            <h2 className="text-[20px] mb-3">Creative Director</h2>
            <p>
              Sophia is a visionary leader with a passion for innovative design
              and strategic thinking.
            </p>
            <div className="team-button mt-3 w-[120px] p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-700 text-center inline-block">
              <a href="#">View Details</a>
            </div>
          </div>
        </div>
 
        <div className="team-card bg-white mx-3 p-4 rounded-lg shadow-md">
          <img
            src={TeamMember1}
            className="w-full h-[200px] rounded-lg object-cover"
            alt="Liam Johnson"
          />
          <div className="team-details">
            <h1 className="text-2xl mt-2 mb-1 font-bold">Liam Johnson</h1>
            <h2 className="text-[20px] mb-3">Marketing Head</h2>
            <p>
              Liam crafts brilliant marketing strategies that bring brands to
              life.
            </p>
            <div className="team-button mt-3 w-[120px] p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-700 text-center inline-block">
              <a href="#">View Details</a>
            </div>
          </div>
        </div>
 
        <div className="team-card bg-white mx-3 p-4 rounded-lg shadow-md">
          <img
            src={TeamMember1}
            className="w-full h-[200px] rounded-lg object-cover"
            alt="Ava Smith"
          />
          <div className="team-details">
            <h1 className="text-2xl mt-2 mb-1 font-bold">Ava Smith</h1>
            <h2 className="text-[20px] mb-3">UI/UX Designer</h2>
            <p>
              Ava creates seamless and engaging user experiences that captivate
              audiences.
            </p>
            <div className="team-button mt-3 w-[120px] p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-700 text-center inline-block">
              <a href="#">View Details</a>
            </div>
          </div>
        </div>
 
        <div className="team-card bg-white mx-3 p-4 rounded-lg shadow-md">
          <img
            src={TeamMember1}
            className="w-full h-[200px] rounded-lg object-cover"
            alt="Noah Brown"
          />
          <div className="team-details">
            <h1 className="text-2xl mt-2 mb-1 font-bold">Noah Brown</h1>
            <h2 className="text-[20px] mb-3">Developer</h2>
            <p>
              Noah builds robust and scalable digital products with precision
              and passion.
            </p>
            <div className="team-button mt-3 w-[120px] p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-700 text-center inline-block">
              <a href="#">View Details</a>
            </div>
          </div>
        </div> 
    </div>
                    <h1 className="text-4xl font-bold text-center text-white mb-6">
                    Our Team, Our Pride
                    </h1>

                </div>
                </div>
            </section>  */}
        <div className="ml-[10%]"> 
       </div>
        </div>
    );
};

export default Home;