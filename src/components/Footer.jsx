import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const socialBase =
  'w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)] ring-1 ring-gray-200 text-gray-500 hover:text-blue-600 hover:ring-blue-300 transition';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-10 ">
        <div className="flex flex-wrap lg:flex-nowrap gap-y-10 gap-x-30 items-start text-center lg:text-left ">
          {/* Logo + blurb */}
          <div className="w-full sm:w-1/2 lg:w-auto min-w-[200px]">
            <h3 className="text-[16px] poppins-bold text-[#00329B] tracking-wide">LOGO</h3>
            <p className="mt-4 text-[16px] poppins-regular text-[#515151] leading-relaxed w-auto">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
            <p className="mt-4 text-[16px] poppins-regular text-[#515151]">@Lorem</p>
          </div>

            {/* About */}
          <div className="w-full xs:w-1/2 sm:w-1/2 lg:w-auto min-w-[140px]">
            <h4 className="text-[17px] poppins-medium tracking-wide text-[#000000]">About us</h4>
            <ul className="mt-4 space-y-2 text-[16px] poppins-regular text-[#515151]">
              <li><a href="#" className="hover:text-blue-600 transition">Lorem</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Portfolio</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Careers</a></li>
              <li><a href="#contact" className="hover:text-blue-600 transition">Contact us</a></li>
            </ul>
          </div>

          {/* Contact + socials in same visual block */}
          <div className="flex flex-col sm:flex-row lg:flex-row gap-30 w-full sm:w-full lg:w-auto justify-center items-center lg:items-end">
            <div className="min-w-[200px]">
              <h4 className="text-[17px] poppins-medium tracking-wide text-[#000000]">Contact us</h4>
              <p className="mt-4 text-[16px] poppins-regular text-[#515151] leading-relaxed max-w-xs">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
              <p className="mt-4 text-[16px] poppins-regular text-[#515151]">+908 89097 890</p>
            </div>

            <div className="lg:pt-2 ml-center ">
   
              <div className="flex items-center gap-4">
                <a href="#" aria-label="Facebook" className={socialBase}><FaFacebookF className="text-[12px]" /></a>
                <a href="#" aria-label="Instagram" className={socialBase}><FaInstagram className="text-[12px]" /></a>
                <a href="#" aria-label="Twitter" className={socialBase}><FaTwitter className="text-[12px]" /></a>
                <a href="#" aria-label="LinkedIn" className={socialBase}><FaLinkedinIn className="text-[12px]" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t border-gray-200">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 py-5">
          <p className="text-center text-[13px] poppins-regular tracking-wide text-[#686868]">
            Copyright © 2021 Lorem All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;