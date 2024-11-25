"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { getScrollAnimation } from "@/lib/utils";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import BattonPrimary from "../button/ButtonPrimary";
import Image from "next/image";

const Feature = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto"
      id="feature"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 my-12">
        {/* Header Section */}
        <ScrollAnimationWrapper>
          <motion.div
            className="flex flex-col items-start justify-center"
            variants={scrollAnimation}
          >
            <h3 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600">
              Выберите онлайн кредит, который вам нужен
            </h3>
          </motion.div>
        </ScrollAnimationWrapper>

        {/* Description Section */}
        <ScrollAnimationWrapper>
          <motion.div
            className="flex flex-col justify-center"
            variants={scrollAnimation}
          >
            <p className="text-lg text-black-500 mb-6">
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

      {/* Images Above Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8 text-center">
        {[
          { label: "На карту" },
          { label: "Без отказа" },
          { label: "До зарплаты" },
          { label: "Без процентов" },
        ].map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="mb-4">
              <Image
                src="/assets/Free.png"
                alt={item.label}
                width={50}
                height={50}
              />
            </div>
            <BattonPrimary className="bg-orange-500 text-white px-6 py-3 rounded-lg font-medium shadow hover:bg-orange-600 transition">
              {item.label}
            </BattonPrimary>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feature;
