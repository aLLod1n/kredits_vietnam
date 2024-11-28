"use client";

import { useState } from "react";
import { useMemo } from "react";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import { getScrollAnimation } from "@/lib/utils";
import Slider from "react-slick";
import Link from "next/link";
import BankCard from "../card/Bankcard";
import Image from "next/image";

const listOffers = [
  {
    name: "TurboMoney",
    logoUrl: "/assets/Free.png",
    link: "https://example.com/turbomoney",
    rating: 5.0,
    amountRange: "20 000 – 127 500 ₸",
    terms: "1 – 20 дн.",
    rate: "0,28%",
  },
  {
    name: "QuickLoan",
    logoUrl: "/assets/Free.png",
    link: "https://example.com/quickloan",
    rating: 4.8,
    amountRange: "50 000 – 200 00₸",
    terms: "5 – 30 дн.",
    rate: "0,35%",
  },
  {
    name: "FastCash",
    logoUrl: "/assets/Free.png",
    link: "https://example.com/fastcash",
    rating: 4.7,
    amountRange: "10 000 – 100 000 ₸",
    terms: "1 – 15 дн.",
    rate: "0,25%",
  },
  {
    name: "FastCash",
    logoUrl: "/assets/Free.png",
    link: "https://example.com/fastcash",
    rating: 4.7,
    amountRange: "10 000 – 100 000 ₸",
    terms: "1 – 15 дн.",
    rate: "0,25%",
  },
];

const Testimoni = () => {
  const settings = {
    dots: true,
    customPaging: function (i: any) {
      return (
        <Link href="" className="">
          <span className="mx-2 rounded-full h-4 w-4 block cursor-pointer transition-all"></span>
        </Link>
      );
    },
    dotsClass: "slick-dots w-max absolute -bottom-8",
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 770,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
    ],
  };

  const [sliderRef, setSliderRef] = useState<any>(null);
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <ScrollAnimationWrapper>
      <motion.div
        variants={scrollAnimation}
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Предложения месяца
        </h2>
        <Slider
          {...settings}
          arrows={false}
          ref={setSliderRef}
          className="flex items-stretch justify-items-stretch"
        >
          {listOffers.map((offer, index) => (
            <div
              className="px-3 flex items-stretch justify-center"
              key={index}
              style={{ maxWidth: "320px", margin: "0 auto" }} // Limit card width
            >
              <BankCard bank={offer} />
            </div>
          ))}
        </Slider>
        <div className="flex w-full items-center justify-end mt-10">
          <div className="flex flex-none justify-between w-auto">
            <div
              className="mx-4 flex items-center justify-center h-14 w-14 rounded-full bg-white border-orange-500 border hover:bg-orange-500 hover:text-white-500 transition-all text-orange-500 cursor-pointer"
              onClick={sliderRef?.slickPrev}
            >
              <Image
                alt="arrow-back"
                src="/assets/Icon/eva_arrow-back-fill.svg"
                className="h-6 w-6"
                height={24}
                width={24}
              />
            </div>
            <div
              className="flex items-center justify-center h-14 w-14 rounded-full bg-white border-orange-500 border hover:bg-orange-500 hover:text-white-500 transition-all text-orange-500 cursor-pointer"
              onClick={sliderRef?.slickNext}
            >
              <Image
                alt="arrow-next"
                src="/assets/Icon/eva_arrow-next-fill.svg"
                className="h-6 w-6"
                height={24}
                width={24}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </ScrollAnimationWrapper>
  );
};

export default Testimoni;
