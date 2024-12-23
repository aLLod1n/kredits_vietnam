"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  const [activeLink, setActiveLink] = useState("");
  const [scrollActive, setScrollActive] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrollActive(window.scrollY > 20);
    });

    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);

  return (
    <>
      <header
        className={
          "fixed top-0 w-full z-30  backdrop-blur-sm transition-all bg-blue-500" +
          (scrollActive ? " shadow-md pt-0" : " pt-4")
        }
      >
        <nav className="max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto grid grid-flow-col py-3 sm:py-4">
          <Link
            href="/"
            className="col-start-1 col-end-2 flex items-center cursor-pointer hover:opacity-80 duration-200"
            onClick={() => setActiveLink("")}
          >
            <Image alt="logo" src="/assets/Logo.png" height={70} width={70} />
          </Link>
          <ul className="hidden lg:flex col-end-8 text-black-500 items-center relative">
            <li
              className="relative group"
              onMouseEnter={() => setDropdownVisible(true)}
              onMouseLeave={() => setDropdownVisible(false)}
            >
              <Link
                href="/zaimy-online"
                onClick={() => setActiveLink("zaimy-online")}
                className={
                  "px-4 py-2 mx-2 cursor-pointer animation-hover inline-block relative" +
                  (activeLink === "zaimy-online"
                    ? " text-orange-500 animation-active "
                    : " text-black hover:text-orange-500 ")
                }
              >
                Займы онлайн
              </Link>
              {dropdownVisible && (
                <ul className="absolute top-full left-0 bg-white shadow-lg rounded-lg w-56 border border-gray-300 z-50">
                  {[
                    { label: "На карту", href: "/zaimy-online/na-kartu" },
                    { label: "Без отказа", href: "/zaimy-online/bez-otkaza" },
                    { label: "До зарплаты", href: "/zaimy-online/do-zarplaty" },
                    {
                      label: "Без процентов",
                      href: "/zaimy-online/bez-procentov",
                    },
                  ].map((item, index, array) => (
                    <li
                      key={item.href}
                      className={`${index === 0 ? "rounded-t-lg" : ""} ${
                        index === array.length - 1 ? "rounded-b-lg" : ""
                      }`}
                    >
                      <Link
                        href={item.href}
                        aria-label={`Navigate to ${item.label}`}
                        className={`block px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-500 hover:text-white transition duration-200 ease-in-out cursor-pointer`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <Link
              href="/about"
              onClick={() => setActiveLink("about")}
              className={
                "px-4 py-2 mx-2 cursor-pointer animation-hover inline-block relative" +
                (activeLink === "about"
                  ? " text-orange-500 animation-active "
                  : " text-black hover:text-orange-500 ")
              }
            >
              о нас
            </Link>
            <Link
              href="/contact"
              onClick={() => setActiveLink("contact")}
              className={
                "px-4 py-2 mx-2 cursor-pointer animation-hover inline-block relative" +
                (activeLink === "contact"
                  ? " text-orange-500 animation-active "
                  : " text-black hover:text-orange-500 ")
              }
            >
              контакт
            </Link>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
