"use client";

import { useState } from "react";
import { useMemo } from "react";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import { getScrollAnimation } from "@/lib/utils";
import Image from "next/image";

const FAQ2 = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  interface FAQ {
    question: string;
    answer: string;
  }

  const toggleDropdown = (index: number): void => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Как выбрать оптимальную компанию по выдаче онлайн-кредита?",
      answer:
        "Для выбора оптимальной компании по выдаче онлайн-кредита учитывайте процентные ставки, сроки погашения и требования к заемщикам. На Zaimyinfo.kz вы можете легко сравнить условия разных компаний и выбрать наиболее выгодное предложение. Обратите внимание на репутацию компании, прозрачность условий и скорость обработки заявки, чтобы сделать уверенный выбор.",
    },
    {
      question: "Как сравнить процентные ставки разных компаний?",
      answer:
        "Вы можете использовать платформу Zaimyinfo.kz для сравнения процентных ставок и выбора лучшего предложения.",
    },
    {
      question: "Какие компании предоставляют лучшие условия?",
      answer:
        "Лучшие условия предоставляют компании с низкими ставками и минимальными требованиями к заемщикам.",
    },
    {
      question: "Как выбрать подходящий срок погашения кредита?",
      answer:
        "Определите срок, который будет удобен для погашения, исходя из вашего дохода и финансовых обязательств.",
    },
    {
      question: "Что важно учитывать при выборе компании?",
      answer:
        "Учитывайте процентные ставки, условия погашения, репутацию компании и прозрачность условий.",
    },
    {
      question: "Можно ли получить кредит без поручителей?",
      answer:
        "Да, многие компании предоставляют кредиты без поручителей. Это можно проверить на Zaimyinfo.kz.",
    },
    {
      question: "Как проверить надежность компании?",
      answer:
        "Проверьте наличие лицензии, отзывы клиентов и репутацию компании на рынке.",
    },
    {
      question: "Какие документы нужны для подачи заявки?",
      answer:
        "Чаще всего требуется паспорт, справка о доходах и контактные данные.",
    },
  ];
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <ScrollAnimationWrapper>
      <motion.div
        variants={scrollAnimation}
        className="max-w-screen-xl mt-12 mb-6 sm:mt-16 sm:mb-16 px-6 sm:px-8 lg:px-16 mx-auto grid grid-cols-1 md:grid-cols-2 gap-12"
        id="faq2"
      >
        {/* Left Section (Image) */}
        <div className="flex justify-center items-center h-[400px]">
          <Image
            src="/assets/FAQ2.jpg"
            alt="FAQ Illustration"
            className="w-full h-full object-cover"
            width={400}
            height={400}
          />
        </div>

        {/* Right Section */}
        <div>
          <h3 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-6">
            Как выбрать оптимальную компанию по выдаче онлайн-кредита?
          </h3>
          <p className="text-lg text-black-500 mb-8">
            Для выбора оптимальной компании по выдаче онлайн-кредита учитывайте
            процентные ставки, сроки погашения и требования к заемщикам. На
            Zaimyinfo.kz вы можете легко сравнить условия разных компаний и
            выбрать наиболее выгодное предложение. Обратите внимание на
            репутацию компании, прозрачность условий и скорость обработки
            заявки, чтобы сделать уверенный выбор.
          </p>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index}>
                <button
                  onClick={() => toggleDropdown(index)}
                  className="flex justify-between items-center w-full text-left text-lg font-medium text-black-500"
                >
                  {faq.question}
                  <motion.span
                    initial={{ rotate: 0 }}
                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-gray-500"
                  >
                    ▼
                  </motion.span>
                </button>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mt-4 text-gray-600 text-sm"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </ScrollAnimationWrapper>
  );
};

export default FAQ2;
