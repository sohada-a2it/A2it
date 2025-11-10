"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { FaInternetExplorer, FaHeart, FaAmazon, FaOpencart, FaShopify, FaEbay } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { CiFacebook, CiInstagram, CiLinkedin, CiTwitter, CiYoutube } from "react-icons/ci";
import { IoCodeSlash, IoServerOutline } from "react-icons/io5";
import { SiGamedeveloper } from "react-icons/si";
import { MdScreenSearchDesktop } from "react-icons/md";

function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <nav id="navbar" className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="flex items-center container mx-auto justify-around p-7">
        <div className="logo">
          <Link href="/">
            <img src="/images/A2ITLogo.png" className="w-[50px] h-[30px]" alt="logo" />
          </Link>
        </div>

        <div className="menu flex gap-8 text-lg">
          <Link href="/" className={isActive("/") ? "font-bold" : "font-medium"}>
            Home
          </Link>

          <Link href="/about" className={isActive("/about") ? "font-bold" : "font-medium"}>
            About Us
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <button onClick={() => setOpen(!open)} className="font-medium">
              Services
            </button>

            {/* Dropdown */}
            <ul
              className={`absolute left-[-260%] w-[520px] bg-white border rounded shadow-lg p-2 flex gap-3 transition-all duration-300
                ${open ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"}
              `}
            >
              {/* First Column */}
              <div className="list1 flex flex-col gap-1">
                <li>
                  <Link href="/services/design-development" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <IoCodeSlash className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">Design And Development</span>
                  </Link>
                </li>
                <li>
                  <Link href="/services/amazon" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <FaAmazon className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">Amazon</span>
                  </Link>
                </li>
                <li>
                  <Link href="/services/erp" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <SiGamedeveloper className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">ERP System Development</span>
                  </Link>
                </li>
                <li>
                  <Link href="/services/server-hosting" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <IoServerOutline className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">Server And Hosting Services</span>
                  </Link>
                </li>
              </div>

              {/* Second Column */}
              <div className="list1 flex flex-col gap-1">
                <li>
                  <Link href="/services/e-commerce" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <FaOpencart className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">E-commerce</span>
                  </Link>
                </li>
                <li>
                  <Link href="/services/shopify" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <FaShopify className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">Shopify</span>
                  </Link>
                </li>
                <li>
                  <Link href="/services/seo" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <MdScreenSearchDesktop className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">SEO/SEM/PPC</span>
                  </Link>
                </li>
                <li>
                  <Link href="/services/e-bay" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-100 transition-colors duration-300">
                    <div className="p-1 rounded bg-[#0063A5] text-white group-hover:bg-blue-200 transition-colors duration-300">
                      <FaEbay className="group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                    <span className="group-hover:text-blue-600 transition-colors duration-300">E-bay</span>
                  </Link>
                </li>
              </div>
            </ul>
          </div>

          <Link href="/portfolio" className={isActive("/portfolio") ? "font-bold" : "font-medium"}>
            Portfolio
          </Link>
          <Link href="/blog" className={isActive("/blog") ? "font-bold" : "font-medium"}>
            Blog
          </Link>
          <Link href="/contact" className={isActive("/contact") ? "font-bold" : "font-medium"}>
            Contact
          </Link>
        </div>

        <div className="nav-icon flex gap-4 text-2xl font-bold">
          <div className="hover:bg-[#00B0F0] hover:text-black bold rounded-full">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <CiFacebook />
            </a>
          </div>
          <div className="hover:bg-[#00B0F0] hover:text-black bold rounded-full">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <CiInstagram />
            </a>
          </div>
          <div className="hover:bg-[#00B0F0] hover:text-black bold rounded-full">
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
              <CiLinkedin />
            </a>
          </div>
          <div className="hover:bg-[#00B0F0] hover:text-black bold rounded-full">
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
              <CiTwitter />
            </a>
          </div>
          <div className="hover:bg-[#00B0F0] hover:text-black bold rounded-full">
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
              <CiYoutube />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
