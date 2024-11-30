import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div
      className="bg-white-300 pt-10 pb-10"
      style={{ backgroundColor: "rgb(0, 175, 202)" }}
    >
      <div className="max-w-screen-xl w-full mx-auto px-6 sm:px-8 lg:px-16 grid grid-cols-1 sm:grid-cols-12 gap-4">
        {/* Logo and Description Section */}
        <div className="sm:col-span-4 flex flex-col items-start">
          <Image alt="logo" src="/assets/Logo.png" height={70} width={70} />
          <p className="mb-4">
            Мы не являемся отдельной микрокредитной компанией, мы предлагаем
            сравнение различных микрофинансовых компаний на одной странице.
          </p>
          <div className="flex w-full mt-2 mb-8 -mx-2">
            <div className="mx-2 bg-white rounded-full items-center justify-center flex p-2 shadow-md">
              <Image
                alt="logo"
                src="/assets/Icon/facebook.svg"
                width={6}
                height={6}
              />
            </div>
            <div className="mx-2 bg-white rounded-full items-center justify-center flex p-2 shadow-md">
              <Image
                alt="logo"
                src="/assets/Icon/twitter.svg"
                width={6}
                height={6}
              />
            </div>
            <div className="mx-2 bg-white rounded-full items-center justify-center flex p-2 shadow-md">
              <Image
                alt="logo"
                src="/assets/Icon/instagram.svg"
                width={6}
                height={6}
              />
            </div>
          </div>
          <p className="text-gray-400">©{new Date().getFullYear()} - Kredits</p>
        </div>

        {/* Links Section */}
        <div className="sm:col-span-2 flex flex-col">
          <p className="text-black-500-600 mb-4 font-bold text-lg">Страницы</p>
          <ul className="text-black-500">
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              <Link href="/blog">Блог</Link>
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              <Link href="/about">О нас</Link>
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              <Link href="/contact">Контакт</Link>
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2 flex flex-col">
          <p className="text-black-500-600 mb-4 font-bold text-lg">страницы</p>
          <ul className="text-black-500">
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Полезные ресурсы
            </li>
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              расположение
            </li>
          </ul>
        </div>

        <div className="sm:col-span-2 flex flex-col">
          <p className="text-black-500-600 mb-4 font-bold text-lg">
            Свяжитесь с нами
          </p>
          <ul className="text-black-500">
            <li className="my-2 hover:text-orange-500 cursor-pointer transition-all">
              Add your location 123 Anywhere St., Any City, ST 12345
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="max-w-screen-xl w-full mx-auto px-6 sm:px-8 lg:px-16 mt-8">
        <div className="flex justify-between items-center text-black-500 text-sm">
          <span>Sales@ZAIMYINFO.KZ</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-orange-500 transition">
              Условия обслуживания
            </a>
            <a href="#" className="hover:text-orange-500 transition">
              политика конфиденциальности
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
