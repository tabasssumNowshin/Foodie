import React from "react";
import Navbar from "../Layout/Navbar";
import foodbowl from "../assets/home-banner-image.png";
import BannerBackground from "../assets/home-banner-background.png";
import { FiArrowRight } from "react-icons/fi";

const Home = () => {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Banner Section */}
      <div
        className="flex flex-col lg:flex-row items-center justify-between pt-[180px] px-6 lg:px-[215px] relative"
        style={{
          backgroundImage: `url(${BannerBackground})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right top",
          left: '20px',
          backgroundSize: "700px auto",
        }}
      >
        {/* Text Section */}
        <div className="flex flex-col justify-center items-start max-w-[600px]">
          <h1 className="text-[#4C4C4C] font-bold text-[40px] md:text-[60px] leading-tight">
            Your Favourite Food <br /> Delivered Hot & <br /> Fresh
          </h1>
          <p className="text-[#6A6A6A] mt-8 font-semibold text-[20px] md:text-[25px] leading-relaxed">
            Healthy switcher chefs do all the prep work, like peeling, chopping
            & marinating, so you can cook a fresh food.
          </p>
          <button className="bg-[#FE9E0D] mt-10 text-white flex items-center gap-3 px-10 py-5 rounded-full text-[20px] font-semibold hover:bg-[#e48f0f] transition">
            Order Now <FiArrowRight className="text-2xl" />
          </button>
        </div>

        {/* Image Section */}
        <div className="mt-10 lg:mt-0 relative flex justify-center">
          <img
            src={foodbowl}
            alt="food bowl"
            className="rounded-full object-cover shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
