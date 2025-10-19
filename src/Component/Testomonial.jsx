import React from 'react';
import profile from "../assets/john-doe-image.png"
import { FaStar } from "react-icons/fa";
function Testimonial() {
  return (
    <div  className="mt-[230px] text-center">
     <p className="text-[#F4980D] font-bold text-[25px]">Testimonial</p>
        <h2 className="text-[60px] font-bold text-[#4C4C4C] mt-[35px]">What They Are Saying</h2>
        <p className="font-semibold text-[25px] text-[#828282] mt-[35px]">
          Lorem ipsum dolor sit amet consectetur. Non tincidunt <br /> 
magna non et elit. Dolor  turpis molestie dui br
magnis facilisis at fringilla quam.
        </p>

        <div className='mt-[100px] '>
          <div className="bg-white shadow-md rounded-2xl p-8   mx-auto w-[928px] h-[454px]">
          <img
            src={profile}
            alt="User"
            className="rounded-full w-[117px] h-[117px] mx-auto mb-[34px]"
          />
          <p className="text-[#515151] text-[25px] font-semibold mb-4">
            Lorem ipsum dolor sit amet consectetur. Non tincidunt <br /> magna non et elit.
            Dolor turpis molestie dui <br />magnis facilisis at fringilla quam.
          </p>

          <div className="flex justify-center gap-[8px] mb-[37px] text-[#FE9E0D] text-lg">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <h3 className="font-semibold text-[30px] text-[#1C1C1C]">John Doe</h3>
        </div>
        </div>
    </div>
  );
}

export default Testimonial;
