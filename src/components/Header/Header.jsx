import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";

const Header = () => {
  return (
    <div className="bg-[#02525B] p-4 w-[90%] hidden md:block h-[53px] rounded-b-[30px] mx-auto">
      <div className="flex gap-4 items-center">
        <p className="text-white">+6108-666-0112</p>
        <p className="text-white">info@abc.com</p>
      </div>
      <div className="flex gap-8 justify-end text-white text-lg mt-[-24px]">
        <FaFacebookF className="cursor-pointer" />
        <FaXTwitter className="cursor-pointer" />
        <FaLinkedinIn className="cursor-pointer" />
        <FaYoutube className="cursor-pointer" />
      </div>
    </div>
  );
};

export default Header;
