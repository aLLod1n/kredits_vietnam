"use client";

import { useState } from "react";
import Image from "next/image";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: FAQ[];
  lending: boolean;
}

const FAQ1 = ({ faqs, lending }: FAQProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleDropdown = (index: number): void => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div
      className="max-w-screen-xl mt-12 mb-6 sm:mt-16 sm:mb-16 px-6 sm:px-8 lg:px-16 mx-auto grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12 fade-up"
      id="faq"
    >
      <div>
        <h2 className="text-xl sm:text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-6">
          Часто задаваемые вопросы о кредитах онлайн
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index}>
              <button
                onClick={() => toggleDropdown(index)}
                className="flex justify-between items-center w-full text-left text-base sm:text-lg font-medium text-black-500"
              >
                <h3>{faq.question}</h3>
                <span className="text-gray-500">▼</span>
              </button>
              {activeIndex === index && (
                <p className="mt-4 text-gray-600 text-sm sm:text-base">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
          {lending && (
            <div className="flex flex-col justify-between items-center w-full text-left text-base sm:text-lg font-medium text-black-500">
              <button className="flex justify-between items-center w-full text-left text-base sm:text-lg font-medium text-black-500">
                <h3>Как Избежать Высоких Процентов?</h3>
                <span className="text-gray-500">▼</span>
              </button>
              <p className="mt-4 text-gray-600 text-sm sm:text-base">
                На сервисе подобраны лучшие компании по кредитованию. Но у
                каждой из них отличаются условия получения кредита. Есть
                несколько полезных советов как избежать высоких процентов при
                выборе ссуды. Если кредит удалось получить от интернет-банка, то
                там будет меньшая процентная ставка. Но в МФО проценты будут
                выше, однако и требований к заемщику выдвигается меньше. Более
                того, на первый кредит многие компании дают 0%, но эта ставка
                действует определенное время от 1 до 7 дней. А дальше будет
                считаться стандартная ставка. При выборе компании нужно обращать
                внимание на их условия и проценты. Для этого есть
                онлайн-калькулятор, позволяющий рассчитать долговую нагрузку.
                Обязательно нужно смотреть на наличие скрытых комиссий.
                Некоторые МФО предлагают программы лояльности, позволяющие взять
                кредит на выгодных условиях.
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="flex justify-center items-center h-[800px]">
        <div className="relative w-full h-full">
          <Image
            src="/assets/FAQ1.jpg"
            alt="FAQ Illustration"
            fill
            style={{ objectFit: "cover" }}
            loading="lazy"
            sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>
    </div>
  );
};

export default FAQ1;
