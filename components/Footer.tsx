import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-cyan-500 text-white pt-10 pb-10">
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8 lg:px-16 grid grid-cols-1 sm:grid-cols-12 gap-8">
        {/* Logo and Description Section */}
        <div className="sm:col-span-4 flex flex-col items-start">
          <Image alt="logo" src="/assets/Logo.png" height={70} width={70} />
          <p className="mt-4 mb-4 text-gray-200">
            Мы не являемся отдельной микрокредитной компанией, мы предлагаем
            сравнение различных микрофинансовых компаний на одной странице.
          </p>
          <div className="flex gap-6">
            {[
              { src: "/assets/fb.jpg", alt: "Facebook" },
              { src: "/assets/tl.jpg", alt: "Telegram" },
              { src: "/assets/vk.jpg", alt: "VK" },
            ].map((icon, index) => (
              <div
                key={index}
                className="cursor-pointer hover:opacity-80 transition"
              >
                <Image
                  src={icon.src}
                  alt={icon.alt}
                  width={50}
                  height={50}
                  className="rounded-full"
                />
              </div>
            ))}
          </div>
          <p className="mt-4 text-gray-300">
            &copy; {new Date().getFullYear()} - Kredits
          </p>
        </div>

        {/* Links Section */}
        <div className="sm:col-span-2">
          <h3 className="text-lg font-bold mb-4">Страницы</h3>
          <ul className="space-y-2">
            <li className="hover:text-orange-300 transition">
              <Link href="/blog">Блог</Link>
            </li>
            <li className="hover:text-orange-300 transition">
              <Link href="/about">О нас</Link>
            </li>
            <li className="hover:text-orange-300 transition">
              <Link href="/contact">Контакт</Link>
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2">
          <h3 className="text-lg font-bold mb-4">Ресурсы</h3>
          <ul className="space-y-2">
            <li className="hover:text-orange-300 transition">
              Полезные ресурсы
            </li>
            <li className="hover:text-orange-300 transition">расположение</li>
          </ul>
        </div>

        <div className="sm:col-span-2">
          <h3 className="text-lg font-bold mb-4">Свяжитесь с нами</h3>
          <ul className="space-y-2">
            <li className="hover:text-orange-300 transition">
              Add your location 123 Anywhere St., Any City, ST 12345
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="max-w-screen-xl mx-auto px-6 sm:px-8 lg:px-16 mt-8 border-t border-gray-200 pt-4">
        <div className="flex flex-col sm:flex-row justify-between items-center text-gray-200 text-sm">
          <span>Sales@ZAIMYINFO.KZ</span>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link
              href="/terms-of-use"
              className="hover:text-orange-300 transition"
            >
              Условия обслуживания
            </Link>
            <Link
              href="/privacy-policy"
              className="hover:text-orange-300 transition"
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
