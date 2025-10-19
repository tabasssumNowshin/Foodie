import React from "react";
import delivery from "../assets/delivery-image.png";
import meal from "../assets/pick-meals-image.png";
import choose from "../assets/choose-image.png";

const Work = () => {
  return (
    <div className="text-center mt-[231px] mb-10">
      <p className="text-[#F4980D] font-bold text-[25px]">Work</p>
      <h2 className="text-[60px] font-bold text-[#4C4C4C] mt-[35px]">
        How It Works
      </h2>
      <p className="font-semibold text-[25px] text-[#828282] mt-[35px]">
        Lorem ipsum dolor sit amet consectetur. Non tincidunt <br /> magna non
        et elit.Dolor turpis molestie dui <br />
        magnis facilisis at fringilla quam.
      </p>

      <div className="flex justify-center mt-[120px] gap-[80px]">
        <div className="bg-[#FFFFFF] w-[344px] h-[437px] rounded-2xl">
          <img
            src={meal}
            alt="Pick Meals"
            className="ml-[123.61px] mr-[131.72px] mt-[30.15px] mb-[52px] w-[119.93px] h-[122px]"
          />

          <h3 className="font-bold text-[#505050] text-[30px] mb-[50px]">
            Pick Meals
          </h3>
          <p className="text-[#474747] text-[20px] font-semibold mb-[22px] p-2">
Lorem ipsum dolor sit amet consectetur. Maecenas orci et sagittis duis elementum interdum facilisi bibendum.
          </p>
        </div>

        <div className="bg-[#FFFFFF] w-[344px] h-[437px] rounded-2xl">
          <img
            src={choose}
            alt="Choose How Often"
            className="ml-[107.88px] mr-[116.19px] mt-[38.15px] mb-[60.92px] w-[91.67px] h-[106.44px]"
          />
          <h3 className="font-bold text-[#505050] text-[30px] mb-[50px]">
            Choose How Often
          </h3>
          <p className="text-[#474747] text-[20px] font-semibold mb-[21px] p-2">
           Lorem ipsum dolor sit amet consectetur. Maecenas
            orci et
          </p>
        </div>

       <div className="bg-[#FFFFFF] w-[344px] h-[437px] rounded-2xl">
          <img
            src={delivery}
            alt="Fast Deliveries"
            className="w-[110px] h-[80px] mx-[117px] mt-[49px] mb-[70px]"
          />
          <h3 className="font-bold text-[#505050] text-[30px] mb-[50px]">Fast Deliveries</h3>
          <p className="text-[#474747] text-[20px] font-semibold mb-[21px] p-2">
            Lorem ipsum dolor sit amet consectetur. Maecenas orci et lorem ipsum
          </p>
        </div>
      </div>
    </div>
  );
};

export default Work;
