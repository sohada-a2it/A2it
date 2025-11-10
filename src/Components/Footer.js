import React from 'react';
import { FaHeart } from 'react-icons/fa';
// import footerLogo from '../assets/a2ITLogo.png';
import { FaLocationDot } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { CiFacebook } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";



function Footer () {
    return (
        <footer className="container mx-auto flex justify-between m-10">
            <div className='flex w-[30%] ' >
                <img src="/images/a2ITLogo.png" className='w-[60px] h-[40px] mr-4 bg-white p-2 rounded-md' alt="" />
                <div className="logo-details">
                    <h2 className='text-2xl font-poppins '>A2it Ltd</h2>
                    <h3 className='my-2 font-medium poppins'>Build Your Dreams</h3>
                    <p className='w-[250px]'>Transforming ideas into digital reality through innovative solutions and cutting-edge technology. We design and develop systems.</p>
                </div>
            </div>
            <div className=' w-[23%]'>
                <h2 className='underline decoration-4 underline-offset-4 decoration-[#0063A5] text-2xl bold font-poppins'>Quick Link</h2>
                <ul className='flex-col gap-2 mt-4'>
                    <li><a href="">Home </a></li>
                    <li><a href="">Portfolio</a></li>
                    <li><a href="">About Us</a></li>
                    <li><a href="">Blogs </a></li>
                    <li><a href="">Contact</a></li>
                </ul>
            </div>
            <div className=' w-[23%]'>
                <h2 className='underline decoration-4 underline-offset-4 decoration-[#0063A5] text-2xl bold font-poppins'>Contact Us</h2>
                <ul className='flex-col gap-2 mt-4'>
                    <li className='flex'>
                        <FaLocationDot className='text-[#0063A5] mr-2 text-[30px]'/>
                        <a href=""><p className=' align-items '>Plot No 470 Road No 06 (Old 29)
                            DOHS Mirpur, Dhaka Division, Bangladesh</p></a></li>
                    <li className='flex'>
                        <IoCall  className='text-[#0063A5] mr-2 text-[20px]'/>

                        <a href=""><p className=' '> +881234567</p></a></li>
                    <li className='flex'>
                        <FaLocationDot className='text-[#0063A5] mr-2 text-[20px]' />
                        <a href=""><p  >info@a2it.com</p></a></li>
                </ul>
            </div>
            <div className=' w-[23%]'>
                <h2 className='underline decoration-4 underline-offset-4 decoration-[#0063A5] text-2xl bold font-poppins'>Policies</h2>
                <ul className='flex gap-2 '>
                    <ul className='flex-col gap-2 mt-4'>
                        <li><a href="">Privacy Policies</a></li>
                        <li><a href="">Terms of service</a></li>
                        <li><a href="">Sitemap</a></li>
                    </ul>
                </ul>
                   <div className="flex gap-2 mt-3">
                      <div className="icon">
                        <a href=""><CiFacebook className='w-[30px] h-[30px] rounded-full bg-[#0063A5] text-white hover:bg-white hover:text-[#0063A5]' /></a>
                     </div>
                     <div className="icon">
                        <a href=""><CiLinkedin   className='w-[30px] h-[30px] rounded-full bg-[#0063A5] text-white hover:bg-white hover:text-[#0063A5]'/></a>
                     </div>
                     <div className="icon"> 
                        <a href=""><CiTwitter   className='w-[30px] h-[30px] rounded-full bg-[#0063A5] text-white hover:bg-white hover:text-[#0063A5]'/></a>
                     </div>
                   </div>
            </div>
        </footer>
    );
};

export default Footer;