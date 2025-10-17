import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image1 from "../../assets/Images/blue.png";
import image2 from "../../assets/Images/history.png";
import image3 from "../../assets/Images/geo.png";
import image4 from "../../assets/Images/land.png";
import Slider from "react-slick";

const cards = [
  { title: "AB in Figures", image: image1 },
  { title: "History", image: image2 },
  { title: "Geography & Climate", image: image3 },
  { title: "Landmarks", image: image4 },
  { title: "AB in Figures", image: image1 },
  { title: "History", image: image2 },
  { title: "Geography & Climate", image: image3 },
  { title: "Landmarks", image: image4 },
];

const ImageCarousel = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="w-[90%] mx-auto mt-8">
      <Slider {...settings}>
        {cards.map((c, i) => (
          <div key={i} className="px-2">
            {/* Outer skewed shape */}
            <div
              className="
                relative aspect-[4/5] min-h-[260px]
                rounded-[22px] overflow-hidden
                transform-gpu skew-x-[-12deg]
                bg-gray-200 shadow-lg
              "
            >
              {/* Image fills the skewed shape correctly */}
              <div className="absolute inset-0 transform-gpu skew-x-[12deg] scale-[1.3]">
                <img
                  src={c.image}
                  alt={c.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
              </div>

              {/* Title */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 skew-x-[12deg] w-[88%] text-center">
                <h3 className="text-white text-sm sm:text-base md:text-lg font-semibold drop-shadow">
                  {c.title}
                </h3>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageCarousel;
