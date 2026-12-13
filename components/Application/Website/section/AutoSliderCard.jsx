"use client";
import React from "react";
import Slider from "react-slick";
import { ReviewCard } from "../Review/ReviewCart";
import { useBreakpoint } from "@/hooks/useBreakpoint";

function AutoSliderCard({ reviews }) {
  const { isMobile, isTablet } = useBreakpoint();

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: isMobile ? 1 : isTablet ? 2 : 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 9000,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
  };

  return (
    <div className="overflow-hidden">
      <Slider {...settings} className="slider py-2 lg:py-5">
        {reviews
          ?.filter((item) => item.review.length > 100)
          ?.map((review, index) => (
            <div key={index} className="px-2 lg:px-3">
              <ReviewCard index={index} {...review} />
            </div>
          ))}
      </Slider>
    </div>
  );
}

export default AutoSliderCard;
