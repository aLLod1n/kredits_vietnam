"use client";
import React from "react";
import Image from "next/image";
import { useFade } from "@/hooks/useFade";

const About = () => {
  useFade({ direction: "up", options: [".fade-up"] });
  return (
    <div className="flex flex-col justify-center min-h-screen gap-20 fade-up">
      <div className="pt-10">
        <div className="max-w-screen-lg mx-auto px-4 sm:px-8 xl:px-16 mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="h-auto sm:h-[400px] flex flex-col justify-between">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-500 mb-6">
                  О нас
                </h1>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
                  Добро пожаловать на наш сайт! Мы стремимся предоставить вам
                  лучший сервис для сравнения финансовых услуг. Узнайте о нашей
                  миссии, ценностях и о том, как мы можем помочь вам достичь
                  ваших целей.
                </p>
              </div>
              <div className="flex flex-wrap gap-6 sm:gap-10 text-base sm:text-lg text-gray-700 mb-8">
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

            <div className="w-full h-auto space-y-4">
              <div className="border border-blue-500 text-orange-500 text-center py-4 rounded-lg">
                Онлайн кредиты
              </div>
              <div className="border border-blue-500 text-orange-500 text-center py-4 rounded-lg">
                Микрокредиты
              </div>
              <div className="border border-blue-500 text-orange-500 text-center py-4 rounded-lg">
                Долгосрочные кредиты
              </div>
              <div className="border border-blue-500 text-orange-500 text-center py-4 rounded-lg">
                Курс валют
              </div>
              <div className="border border-blue-500 text-orange-500 text-center py-4 rounded-lg">
                Блог
              </div>
              <div className="border border-blue-500 text-orange-500 text-center py-4 rounded-lg">
                Контакт
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
