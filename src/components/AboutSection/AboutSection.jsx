import React from "react";
import image1 from "../../assets/Images/image.svg";
import image2 from "../../assets/Images/image1.svg";
import image3 from "../../assets/Images/image2.svg";
import image4 from "../../assets/Images/image3.svg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ImageCarousel from "../ImageCarousel/ImageCarousel";

const AboutSection = () => {
  return (
    <>
      <div className="mt-28 w-[90%] mx-auto mb-16">
        <h2 className="heading_bg">About</h2>
        <span className=" text-2xl sm:text-[54px] font-bold">
          All About
        </span>{" "}
        <span className="peshawar_heading ml-3  text-2xl sm:text-[54px] font-bold rounded-4xl px-10 text-[#029A7F]">
          Peshawar
        </span>
        <p className="text_color text-[16px] uppercase">
          Khyber Pakhtunkhwa Government
        </p>
        <p className="text-[#1F2E47] font-medium text-justify text-[20px] mt-4">
          A dynamic group of leaders who ignite ideas and transform them into
          impactful campaigns.A dynamic group of leaders who ignite ideas and
          transform them into impactful campaigns.A dynamic group of leaders who
          ignite ideas and transform them into impactful campaigns.A dynamic
          group of leaders who ignite ideas and transform them into impactful
          campaigns.A dynamic group of leaders who ignite ideas and transform.
        </p>
        <ImageCarousel />
      </div>
    </>
  );
};

export default AboutSection;
