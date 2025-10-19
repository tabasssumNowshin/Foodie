import React from "react";
import Logo from "../assets/Logo.svg";
import Cart from "../assets/cart.svg";

const Navbar = () => {
  return (
    <nav className="flex text-[#373737] absolute top-0 left-0 right-0 z-50">
      <img src={Logo} alt="" className="ml-[215px] my-[55px]"/>
      <ul className="flex my-[56px]">
        <li className="text-[21px] ml-[281px] mr-[40px] my-[20px] font-bold">
          Home
        </li>
        <li className="text-[21px] mr-[40px] my-[20px] font-bold relative">About</li>
        <li className="text-[21px] mr-[40px] my-[20px] font-bold">
          Testimonials
        </li>
        <li className="text-[21px] mr-[40px] my-[20px] font-bold relative">Contact</li>
        <li className="mr-[40px] my-[20px] ">
          <img src={Cart} alt="" className="w-[37.02px] h-[37.02px]" />
        </li>
      </ul>
      <div className="mr-[215px]">
        <button className="bg-[#FFFFFF] my-[56px] px-[34px] py-[23px]  rounded-full text-[21px] font-bold">
        Booking Now
      </button>
      </div>
    </nav>
  );
};

export default Navbar;
