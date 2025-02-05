"use client";

import React from "react";
import Image from "next/image";
import { useFade } from "@/hooks/useFade";

const Contact = () => {
  useFade({ direction: "up", options: [".fade-up"] });
  return (
    <div className="flex flex-col justify-center min-h-screen gap-20 fade-up">
      <div className="pt-10">
        <div className="max-w-screen-lg mx-auto px-4 sm:px-8 xl:px-16 mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Section */}
            <div className="h-auto sm:h-[400px] flex flex-col justify-between">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-500 mb-6">
                  Свяжитесь с нами!
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
                  Если у вас есть вопросы или предложения, мы всегда готовы
                  помочь. Напишите нам, и мы ответим в кратчайшие сроки.
                  Zaimyinfo.kz — ваш надежный партнер в выборе лучших займов
                </p>
              </div>
              <div className="flex flex-wrap gap-6 sm:gap-10 text-base sm:text-lg text-gray-700">
                <button className="bg-blue-500 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg shadow-lg hover:bg-orange-500 transition duration-300">
                  Отправить
                </button>
                <a
                  href="https://www.facebook.com/zaimyinfokz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <Image
                    src="/assets/fb.jpg"
                    alt="Facebook"
                    width={50}
                    height={50}
                    className="rounded-full"
                    loading="lazy"
                  />
                </a>
                <a
                  href="https://t.me/zaimyinfokz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <Image
                    src="/assets/tl.jpg"
                    alt="Telegram"
                    width={50}
                    height={50}
                    className="rounded-full"
                    loading="lazy"
                  />
                </a>
                <a
                  href="https://vk.com/zaimyinfo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <Image
                    src="/assets/vk.jpg"
                    alt="VK"
                    width={50}
                    height={50}
                    className="rounded-full"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>

            {/* Right Section */}
            <div className="w-full h-auto">
              <Image
                src="/assets/contact.jpg"
                alt="Contact Illustration"
                style={{ objectFit: "cover" }}
                width={600}
                height={400}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
