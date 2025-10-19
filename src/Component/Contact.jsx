import React from 'react';

const Contact = () => {
    return (
        <div>
             <div className="text-center mt-[219px]">
        <h2 className="text-[60px] font-bold text-[#4C4C4C] mt-[35px]">
          Have Question In Mind? <br /> Let Us Help You
        </h2>

        <div className="flex justify-center mt-[100px]">
          <div className="flex bg-[#FFFFFF] rounded-full w-[1052px] h-[148px] ">
            <input
              type="email"
              placeholder="yourmail@gmail.com"
              className="pl-[50px] py-[40px] outline-none text-[#8D8D8D] text-[30px] font-medium pr-[346px]"
            />
            <button className="px-[65.5px] py-[26.5] rounded-full my-[29px] mr-[31px] bg-[#FE9E0D] text-[25px] font-bold text-[#FFFFFF]">
              Submit
            </button>
          </div>
        </div>
      </div>
            
        </div>
    );
};

export default Contact;