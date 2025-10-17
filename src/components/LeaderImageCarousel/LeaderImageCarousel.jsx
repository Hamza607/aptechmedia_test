import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image1 from "../../assets/Images/gandapur.svg";
import image2 from "../../assets/Images/faisal.svg";
import image3 from "../../assets/Images/shahab.svg";
import image4 from "../../assets/Images/atiq.svg";
import Slider from "react-slick";

const LeaderImageCarousel = () => {
  const leaders = [
    {
      image: image1,
      title: "Chief Minister",
      name: "Ali Amin Khan Gandapur",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // green
    },
    {
      image: image2,
      title: "Governor",
      name: "Faisal Karim Kundi",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // cyan
    },
    {
      image: image3,
      title: "Chief Secretary",
      name: "Shahab Ali Shah",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // green
    },
    {
      image: image4,
      title: "Chief Justice Highcourt",
      name: "S.M. Attique Shah",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // cyan
    },
    {
      image: image1,
      title: "Chief Minister",
      name: "Ali Amin Khan Gandapur",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // green
    },
    {
      image: image2,
      title: "Governor",
      name: "Faisal Karim Kundi",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // cyan
    },
    {
      image: image3,
      title: "Chief Secretary",
      name: "Shahab Ali Shah",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // green
    },
    {
      image: image4,
      title: "Chief Justice Highcourt",
      name: "S.M. Attique Shah",
      location: "Khyber Pakhtunkhwa",
      titleColor: "text-[#10B981]", // cyan
    },
    
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="mx-auto mt-8 px-4 pb-16">
      <Slider {...settings}>
        {leaders.map((leader, index) => (
          <div key={index} className="px-2">
            <div className="relative rounded-2xl overflow-hidden shadow-lg group">
              {/* Leader Image */}
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full h-[400px] object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span
                  className={`${leader.titleColor}  text-sm font-[600]  py-1 rounded-md inline-block `}
                >
                  {leader.title}
                </span>
                <h3 className="text-[20px] font-bold mb-1">{leader.name}</h3>
                <p className="text-[12px] text-gray-200">{leader.location}</p>
              </div>

              {/* Link Icon Button */}
              <button className="absolute bottom-6 right-6 w-10 h-10 bg-white border-4 border-green-700 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.568848 0.568863L11.4239 0.568848M11.4239 0.568848L11.4238 11.4239M11.4239 0.568848L0.568863 11.4238"
                    stroke="url(#paint0_linear_78_4202)"
                    strokeWidth="0.904584"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_78_4202"
                      x1="0.568848"
                      y1="5.99635"
                      x2="11.4239"
                      y2="5.99635"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#03A061" />
                      <stop offset="1" stopColor="#0081EC" />
                    </linearGradient>
                  </defs>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default LeaderImageCarousel;
