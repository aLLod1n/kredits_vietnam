"use client";

import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-cyan-500 text-white pt-10 pb-10">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8 lg:px-16 grid grid-cols-1 sm:grid-cols-12 gap-8">
        <div className="sm:col-span-4 flex flex-col items-start">
          <Image alt="logo" src="/assets/Logo.png" height={70} width={70} />
          <p className="mt-4 mb-4 text-gray-200 text-sm sm:text-base">
            Мы не являемся отдельной микрокредитной компанией, мы предлагаем
            сравнение различных микрофинансовых компаний на одной странице.
          </p>
          <div className="flex gap-6">
            {[
              {
                src: "/assets/fb.jpg",
                alt: "Facebook",
                href: "https://www.facebook.com/zaimyinfokz",
              },
              {
                src: "/assets/tl.jpg",
                alt: "Telegram",
                href: "https://t.me/zaimyinfokz",
              },
              {
                src: "/assets/vk.jpg",
                alt: "VK",
                href: "https://vk.com/zaimyinfo",
              },
            ].map((icon, index) => (
              <Link
                key={index}
                href={icon.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="cursor-pointer hover:opacity-80 transition">
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    width={40}
                    height={40}
                    className="rounded-full"
                    loading="lazy"
                  />
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-gray-300 text-sm sm:text-base">
            &copy; {new Date().getFullYear()} - © 2025 Все права защищены
          </p>
        </div>

        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-bold mb-4">Страницы</h3>
          <ul className="space-y-2">
            <li className="hover:text-orange-300 transition text-sm sm:text-base">
              <Link href="/blog" aria-label="Visit Blog">
                Блог
              </Link>
            </li>
            <li className="hover:text-orange-300 transition text-sm sm:text-base">
              <Link href="/about" aria-label="Visit About">
                О нас
              </Link>
            </li>
            <li className="hover:text-orange-300 transition text-sm sm:text-base">
              <Link href="/contact" aria-label="Visit Contact">
                Контакт
              </Link>
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-bold mb-4">Ресурсы</h3>
          <ul className="space-y-2">
            <li className="hover:text-orange-300 transition text-sm sm:text-base">
              Полезные ресурсы
            </li>
            <li className="hover:text-orange-300 transition text-sm sm:text-base">
              Расположение
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2">
          <h3 className="text-base sm:text-lg font-bold mb-4">
            Свяжитесь с нами
          </h3>
          <ul className="space-y-2">
            <li className="hover:text-orange-300 transition text-sm sm:text-base">
              Адрес: 123 Anywhere St., Any City, ST 12345
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 sm:px-8 lg:px-16 mt-8 border-t border-gray-200 pt-4">
        <div className="flex flex-col sm:flex-row justify-between items-center text-gray-200 text-xs sm:text-sm">
          <span>Sales@ZAIMYINFO.KZ</span>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link
              href="/terms-of-use"
              aria-label="Terms of Use"
              className="hover:text-orange-300 transition text-xs sm:text-sm"
            >
              Условия обслуживания
            </Link>
            <Link
              href="/privacy-policy"
              aria-label="Privacy Policy"
              className="hover:text-orange-300 transition text-xs sm:text-sm"
            >
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
