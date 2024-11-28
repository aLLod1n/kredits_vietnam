"use client";

import { useState } from "react";
import { useMemo } from "react";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import { getScrollAnimation } from "@/lib/utils";
import Image from "next/image";

const FAQ1 = () => {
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
      question:
        "Зачем сравнивать кредитные компании онлайн перед подачей заявки?",
      answer:
        "Сравнение кредитных компаний онлайн позволяет быстро найти лучшие условия, избежать ошибок и выбрать подходящий кредит. На Zaimyinfo.kz вы сравните ставки, сроки и требования, чтобы снизить риск отказа и подобрать оптимальное предложение перед подачей заявки.",
    },
    {
      question: "Сколько времени занимает сравнение компаний?",
      answer:
        "Сравнение компаний занимает всего несколько минут благодаря удобному интерфейсу платформы.",
    },
    {
      question: "Какие данные нужно предоставить для сравнения?",
      answer:
        "Для сравнения нужно указать сумму кредита, срок и желаемые условия.",
    },
    {
      question: "Можно ли доверять представленным компаниям?",
      answer:
        "Все компании, представленные на платформе, прошли проверку и обладают необходимыми лицензиями.",
    },
    {
      question: "Как узнать точные условия кредита?",
      answer:
        "Точные условия можно узнать после выбора компании и заполнения заявки.",
    },
    {
      question: "Какие компании доступны для сравнения?",
      answer:
        "На платформе представлены крупнейшие компании с различными предложениями.",
    },
    {
      question: "Есть ли комиссия за использование платформы?",
      answer: "Использование платформы абсолютно бесплатно для пользователей.",
    },
    {
      question: "Как оформить заявку на кредит?",
      answer:
        "Для оформления заявки выберите компанию и заполните онлайн-форму на сайте.",
    },
  ];
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <ScrollAnimationWrapper>
      <motion.div
        variants={scrollAnimation}
        className="max-w-screen-xl mt-12 mb-6 sm:mt-16 sm:mb-16 px-6 sm:px-8 lg:px-16 mx-auto grid grid-cols-1 md:grid-cols-2 gap-12"
        id="faq"
      >
        {/* Left Section */}
        <div>
          <h3 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-6">
            Зачем сравнивать кредитные компании онлайн перед подачей заявки?
          </h3>
          <p className="text-lg text-black-500 mb-8">
            Сравнение кредитных компаний онлайн позволяет быстро найти лучшие
            условия, избежать ошибок и выбрать подходящий кредит. На
            Zaimyinfo.kz вы сравните ставки, сроки и требования, чтобы снизить
            риск отказа и подобрать оптимальное предложение перед подачей
            заявки.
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

        {/* Right Section */}
        <div className="flex justify-center items-center h-[800px]">
          <Image
            src="/assets/FAQ1.jpg"
            alt="FAQ Illustration"
            className="w-full h-full object-cover"
            width={800}
            height={800}
          />
        </div>
      </motion.div>
    </ScrollAnimationWrapper>
  );
};

export default FAQ1;
