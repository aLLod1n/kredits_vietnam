"use client";

import ButtonPrimary from "../../button/ButtonPrimary";
import Image from "next/image";
import Link from "next/link";

const Offers = () => {
  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-4 sm:px-6 lg:px-16 mx-auto fade-up"
      id="feature"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 my-12">
        <div className="flex flex-col items-center md:items-start justify-center">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-relaxed text-gray-800 text-center md:text-left">
            Выберите онлайн кредит, который вам нужен
          </h3>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 text-center md:text-left">
            Выберите подходящий микрозайм из 4 удобных вариантов:{" "}
            <b>На карту</b>, чтобы быстро получить деньги на вашу карту,{" "}
            <b>Без отказа</b>, если вам нужно гарантированное одобрение,{" "}
            <b>До зарплаты</b>, если вам срочно нужны деньги до следующей
            зарплаты, или <b>Без процентов</b>, если вы хотите взять займ без
            дополнительных затрат. Каждый вариант предложит вам удобные условия
            и быстрое одобрение!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mt-8 text-center">
        {[
          {
            label: "На карту",
            img: "/assets/tcards.webp",
            link: "/zaimy-online/na-kartu",
          },
          {
            label: "Без отказа",
            img: "/assets/hands.webp",
            link: "/zaimy-online/bez-otkaza",
          },
          {
            label: "До зарплаты",
            img: "/assets/money.webp",
            link: "/zaimy-online/do-zarplaty",
          },
          {
            label: "Без процентов",
            img: "/assets/dowtrand.webp",
            link: "/zaimy-online/bez-procentov",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-between"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 mb-4">
              {item.img ? (
                <Image
                  src={item.img}
                  alt={item.label}
                  width={150}
                  height={150}
                  className="mx-auto"
                  loading="lazy"
                  sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                "No image"
              )}
            </div>
            <Link
              href={item.link}
              passHref
              className="w-full sm:mw-auto"
              aria-label={item.label}
            >
              <ButtonPrimary className="w-full sm:mw-auto ">
                {item.label}
              </ButtonPrimary>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
