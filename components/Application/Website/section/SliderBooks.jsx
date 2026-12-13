"use client";
import React from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SingleProduct from "../Product/SingleProduct";
import { SectionHeader } from "@/components/Global/SectionHeader";
import { HomePublicationCard } from "../publication/HomePublicationCard";
import BlogCard from "../Blog/BlogCard";
import AuthorCard from "../Author/AuthorCard";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { cn } from "@/lib/utils";

function SampleArrow({ onClick, button, position }) {
  return (
    /* Hidden below lg: on a phone these sat on top of the cards, and with
       position="top" they overlapped the section header. Touch users swipe. */
    <div
      className={`absolute z-1 hidden cursor-pointer rounded-full border border-[#a7a3bc40] bg-white p-2 text-[#0D99FF] shadow-[0px_25px_33px_0px_#6C5DD340] lg:block ${
        position === "top"
          ? `-top-14  ${button === "next" ? "right-0" : "right-12"}`
          : `top-1/2 -translate-y-1/2 ${
              button === "next" ? "right-0" : "left-2"
            }`
      } `}
      onClick={onClick}
    >
      {button === "next" ? <ChevronRight /> : <ChevronLeft />}
    </div>
  );
}

function SliderBooks({
  books,
  title,
  publisher,
  authors,
  stories,
  url,
  length = 6,
  position,
}) {
  const { isMobile, isTablet } = useBreakpoint();

  const perView = stories
    ? isMobile
      ? 1.15
      : isTablet
        ? 2
        : length
    : isMobile
      ? 2
      : isTablet
        ? 3
        : length;

  const settings = {
    speed: 500,
    slidesToShow: perView,
    // Never scroll by less than one slide, and never by more than a full
    // page. `length - 1` went negative/zero for sections set to 1 item.
    slidesToScroll: stories ? 1 : Math.max(1, isMobile || isTablet ? perView : length - 1),
    infinite: stories ? (stories?.length || 0) > 1 : true,
    swipe: true,
    touchMove: true,
    swipeToSlide: true,
    touchThreshold: 12,
    nextArrow: <SampleArrow button="next" position={position} />,
    prevArrow: <SampleArrow button="prev" position={position} />,
  };

  return (
    <div className={cn("contener my-4 p-1 lg:my-5 lg:p-4",stories&&"h-100 lg:h-auto")}>
      <SectionHeader title={title} url={url} />

      <Slider {...settings}>
        {books
          ? books?.map((book, index) => (
              <div key={index} className="px-1.5 lg:px-3">
                <SingleProduct {...book} />
              </div>
            ))
          : publisher
            ? publisher?.map((publisher, index) => (
                <div key={index} className="px-1.5 lg:px-3">
                  <HomePublicationCard {...publisher} />
                </div>
              ))
            : stories
              ? stories?.map((story, index) => (
                  <div key={index} className="px-1.5 lg:px-3">
                    <BlogCard {...story} />
                  </div>
                ))
              : authors &&
                authors?.map((author, index) => (
                  <div key={index} className="px-1.5 lg:px-3">
                    <AuthorCard {...author} />
                  </div>
                ))}
      </Slider>
    </div>
  );
}

export default SliderBooks;
