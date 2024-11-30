"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import { getScrollAnimation } from "@/lib/utils";
import ButtonPrimary from "../button/ButtonPrimary";

const Hero = ({
  listUser = [
    {
      name: "Users",
      number: "390",
      icon: "/assets/Icon/heroicons_sm-user.svg",
    },
    {
      name: "Locations",
      number: "20",
      icon: "/assets/Icon/gridicons_location.svg",
    },
    {
      name: "Server",
      number: "50",
      icon: "/assets/Icon/bx_bxs-server.svg",
    },
  ],
}) => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-24 px-8 xl:px-16 mx-auto"
      // style={{ backgroundColor: "rgb(0, 175, 202)" }}
      id="about"
    >
      <ScrollAnimationWrapper>
        <motion.div
          className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-8 py-6 sm:py-16"
          variants={scrollAnimation}
        >
          <div className=" flex flex-col justify-center items-start row-start-2 sm:row-start-1">
            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-semibold text-black-500-600 leading-normal">
              Все онлайн кредиты в Казахстане
            </h1>
            <p className="text-black text-2xl mt-4 mb-6">
              Сравните все онлайн-кредиты в одном месте.
            </p>
            <ButtonPrimary>применить фильтр</ButtonPrimary>
          </div>
          <div className="flex w-full">
            <motion.div className="h-full w-full" variants={scrollAnimation}>
              <Image
                src="/assets/hero.jpg"
                alt="VPN Illustrasi"
                quality={100}
                width={612}
                height={383}
                layout="responsive"
              />
            </motion.div>
          </div>
        </motion.div>
      </ScrollAnimationWrapper>

      <div className="relative w-full flex overflow mt-12">
        <div className="flex animate-loop gap-8">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg shadow-lg flex items-center justify-center"
            >
              <Image
                src={`https://s3.eu-north-1.amazonaws.com/str.production/Zaimer_180x72_9124f7f898.svg`} // Replace with actual logo paths
                alt={`Partner Logo ${index + 1}`}
                width={96}
                height={96}
                objectFit="contain"
                className="rounded-md"
              />
            </div>
          ))}
        </div>

        <style jsx>{`
          @keyframes loop {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }

          .animate-loop {
            animation: loop 30s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
};

export default Hero;
