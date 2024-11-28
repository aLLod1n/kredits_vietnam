"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { getScrollAnimation } from "@/lib/utils";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import ButtonPrimary from "../button/ButtonPrimary";
import Image from "next/image";
import Link from "next/link";

const Offers = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto"
      id="feature"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 my-12">
        <ScrollAnimationWrapper>
          <motion.div
            className="flex flex-col items-start justify-center"
            variants={scrollAnimation}
          >
            <h3 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 text-center md:text-left">
              Выберите онлайн кредит, который вам нужен
            </h3>
          </motion.div>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper>
          <motion.div
            variants={scrollAnimation}
            className="flex flex-col justify-center"
          >
            <p className="text-lg text-black-500 mb-6 text-center md:text-left">
              Выберите подходящий микрозайм из 4 удобных вариантов:{" "}
              <b>На карту</b>, чтобы быстро получить деньги на вашу карту,{" "}
              <b>Без отказа</b>, если вам нужно гарантированное одобрение,{" "}
              <b>До зарплаты</b>, если вам срочно нужны деньги до следующей
              зарплаты, или <b>Без процентов</b>, если вы хотите взять займ без
              дополнительных затрат. Каждый вариант предложит вам удобные
              условия и быстрое одобрение!
            </p>
          </motion.div>
        </ScrollAnimationWrapper>
      </div>

      <ScrollAnimationWrapper>
        <motion.div
          variants={scrollAnimation}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8 text-center"
        >
          {[
            {
              label: "На карту",
              img: "/assets/tcards.webp",
              link: "/na-kartu",
            },
            {
              label: "Без отказа",
              img: "/assets/hands.webp",
              link: "/bez-otkaza",
            },
            {
              label: "До зарплаты",
              img: "/assets/money.webp",
              link: "/do-zarplaty",
            },
            {
              label: "Без процентов",
              img: "/assets/dowtrand.webp",
              link: "/bez-procentov",
            },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-full h-auto mb-4">
                <Image
                  src={item.img}
                  alt={item.label}
                  width={150}
                  height={150}
                  className="mx-auto"
                />
              </div>
              <Link href={item.link} passHref>
                <ButtonPrimary className="w-full sm:w-auto">
                  {item.label}
                </ButtonPrimary>
              </Link>
            </div>
          ))}
        </motion.div>
      </ScrollAnimationWrapper>
    </div>
  );
};

export default Offers;
