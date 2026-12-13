"use client";

import Image from "next/image";
import Slider from "react-slick";

export default function SimpleSlider({ slider, category }) {
  var settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 700,
    arrows: false,
    cssEase: "linear",
    swipeToSlide: true,
    touchThreshold: 12,
  };

  return (
    <div className="pt-4 lg:pt-9">
      <Slider {...settings} className="contener hero">
        {slider?.map(({ imgurl, alttext }, index) => (
          <div
            key={index}
            className="h-44 overflow-hidden sm:h-56 md:h-72 lg:h-103 lg:rounded-xl"
          >
            <Image
              src={
                imgurl
                  ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${imgurl}`
                  : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/Default-Banner-category.png`
              }
              alt={alttext || ""}
              width={1600}
              height={620}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="h-full w-full object- lg:rounded-xl"
              preload={index === 0}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
