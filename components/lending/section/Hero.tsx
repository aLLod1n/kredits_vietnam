"use client";

import Image from "next/image";
import ButtonPrimary from "../../button/ButtonPrimary";

const Hero = ({}) => {
  return (
    <div
      className="max-w-screen-xl mt-24 px-8 xl:px-16 mx-auto fade-up"
      id="about"
    >
      <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-8">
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
          <div className="h-full w-full">
            <Image
              src="/assets/hero.jpg"
              alt="VPN Illustrasi"
              quality={100}
              width={612}
              height={383}
              layout="responsive"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
