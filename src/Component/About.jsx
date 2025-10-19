import React from "react";
import aboutBackgroundImage from '../assets/about-background-image.png'
import aboutBackGround from '../assets/about-background.png'
import Video from "../assets/Video.svg"

export default function About() {
  return (
    <section className="relative flex items-center justify-between mr-[157px]  bg-[#F6F6F6]">
      
      {/* 🟠 Orange Background + Bowl Image */}
      <div className="relative flex-1 mt-[368px]">
       
        <img
          src={aboutBackGround}
          alt="Background"
          
        />

       
        <img
          src={aboutBackgroundImage}
          alt="Food Bowl"
          className="absolute top-[290px] left-[80px]"
        />
      </div>
      {/* Text Section */}
      <div className="mt-[480px] ml-[493px]">
        <p className="text-[#F4980D] font-bold text-[25px]">About</p>
        <h2 className="text-[60px] font-bold text-[#4C4C4C]">
          Food Is An Important <br /> Part Of A Balanced <br /> Diet
        </h2>
        <p className="text-[#828282] mt-[40px] font-semibold text-[25px]">
          Lorem ipsum dolor sit amet consectetur. Non tincidunt <br /> magna non et elit. Dolor  turpis molestie dui <br />magnis facilisis at fringilla quam.
        </p>
        <p className="mt-[33px] text-[#828282] font-semibold text-[25px]">
            Non tincidunt magna non et elit. Dolor turpis molestie <br />dui magnis facilisis at fringilla quam.
        </p>
        <div className="flex gap-[75px]">
          <button className="bg-[#F4980D] text-white px-[65.5px] py-[26.5px] rounded-full font-bold text-[25px] mt-[67.5px]">
            Learn More
          </button>
          <div className="flex mt-[97.5px]">
            <img src={Video} alt="" className="w-[88.33] h-[88.33]" />
            <p className="font-semibold text-[25px] mt-4 ml-2">Watch Video</p>
          </div>
        </div>
      </div>
    </section>
  );
}
