import React from 'react';
import { FaTwitter, FaLinkedinIn, FaYoutube, FaFacebookF } from "react-icons/fa";

const Footer = () => {
    return (
         <div className="flex mx-[251px]  mt-[198px] ">
        {/* Left - Logo + Socials */}
        <div>
          <h3 className="text-[35px] font-medium text-[#303030] mb-[35px]">FOODIE</h3>
          <div className="flex justify-center md:justify-start gap-4 text-gray-600">
            <FaTwitter className="w-[41.84px] h-[34px] mr-[7px]" />
            <FaLinkedinIn className="w-[36px] h-[36px] mr-[6px]" />
            <FaYoutube className="w-[40px] h-[28px] mr-[6px] mt-2" />
            <FaFacebookF className="w-[20.78px] h-[40px] mr-[6px]" />
          </div>
        </div>

        {/* Middle - Links */}
        <div className="ml-[219px] text-[20px] font-bold text-[#4C4C4C] mr-[136px]">
          <p>Quality</p>
          <p>Help</p>
          <p>Share</p>
          <p>Careers</p>
          <p>Work</p>
          <p>Testimonials</p>
        </div>

        {/* Right - Contact Info */}
        <div className="text-[20px] font-bold text-[#4C4C4C] mr-[39px]">
          <p>244-5333-7783</p>
          <p>hello@food.com</p>
          <p>press@food.com</p>
          <p>contact@food.com</p>
        </div>

        {/* Last - Terms */}
        <div className="text-[20px] font-bold text-[#4C4C4C]">
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    )
};

export default Footer;