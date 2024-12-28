"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const HamburgerIcon = ({ className }: { className: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 8h16M4 16h16"
    />
  </svg>
);

const CloseIcon = ({ className }: { className: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const Header = () => {
  const [activeLink, setActiveLink] = useState("");
  const [dropdownVisibleDesktop, setDropdownVisibleDesktop] = useState(false);
  const [dropdownVisibleMobile, setDropdownVisibleMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShowHeader(false);
      } else if (currentScrollY < lastScrollY) {
        setShowHeader(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
        setDropdownVisibleMobile(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (mobileMenuOpen) {
      setDropdownVisibleMobile(false);
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setDropdownVisibleMobile(false);
  };

  return (
    <header
      className={`fixed top-0 w-full z-30 backdrop-blur-sm transition-transform duration-300 ${
        showHeader ? "transform translate-y-0" : "transform -translate-y-full"
      } ${lastScrollY > 20 ? "shadow-md bg-blue-500" : "bg-blue-500 py-1"}`}
    >
      <nav className="max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto flex items-center justify-between h-16 lg:h-20">
        <Link
          href="/"
          onClick={() => setActiveLink("")}
          className="flex items-center"
        >
          <Image alt="logo" src="/assets/Logo.png" height={70} width={70} />
        </Link>

        <ul className="hidden lg:flex space-x-6 text-white items-center">
          <li
            className="relative group"
            onMouseEnter={() => setDropdownVisibleDesktop(true)}
            onMouseLeave={() => setDropdownVisibleDesktop(false)}
          >
            <Link
              href="/zaimy-online"
              onClick={() => setActiveLink("zaimy-online")}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                activeLink === "zaimy-online"
                  ? "text-orange-500"
                  : "text-white hover:text-orange-500"
              }`}
            >
              Займы онлайн
            </Link>
            {dropdownVisibleDesktop && (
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
          {/* Other Links */}
          <li>
            <Link
              href="/about"
              onClick={() => setActiveLink("about")}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                activeLink === "about"
                  ? "text-orange-500"
                  : "text-white hover:text-orange-500"
              }`}
            >
              о нас
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              onClick={() => setActiveLink("contact")}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                activeLink === "contact"
                  ? "text-orange-500"
                  : "text-white hover:text-orange-500"
              }`}
            >
              контакт
            </Link>
          </li>
        </ul>

        <div className="lg:hidden">
          <button
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="text-white hover:text-orange-500 focus:outline-none focus:text-orange-500"
          >
            {mobileMenuOpen ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <HamburgerIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-blue-500 bg-opacity-95">
          <ul className="flex flex-col space-y-2 p-4">
            <li>
              <Link
                href="/zaimy-online"
                onClick={() => {
                  setActiveLink("zaimy-online");
                  closeMobileMenu();
                }}
                className="block px-4 py-2 text-white hover:text-orange-500"
              >
                Займы онлайн
              </Link>
            </li>
            <li>
              <Link
                href="/zaimy-online/na-kartu"
                onClick={() => {
                  setActiveLink("na-kartu");
                  closeMobileMenu();
                }}
                className="block px-4 py-2 text-white hover:text-orange-500"
              >
                На карту
              </Link>
            </li>
            <li>
              <Link
                href="/zaimy-online/bez-otkaza"
                onClick={() => {
                  setActiveLink("bez-otkaza");
                  closeMobileMenu();
                }}
                className="block px-4 py-2 text-white hover:text-orange-500"
              >
                Без отказа
              </Link>
            </li>
            <li>
              <Link
                href="/zaimy-online/do-zarplaty"
                onClick={() => {
                  setActiveLink("do-zarplaty");
                  closeMobileMenu();
                }}
                className="block px-4 py-2 text-white hover:text-orange-500"
              >
                До зарплаты
              </Link>
            </li>
            <li>
              <Link
                href="/zaimy-online/bez-procentov"
                onClick={() => {
                  setActiveLink("bez-procentov");
                  closeMobileMenu();
                }}
                className="block px-4 py-2 text-white hover:text-orange-500"
              >
                Без процентов
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                onClick={() => {
                  setActiveLink("about");
                  closeMobileMenu();
                }}
                className="block px-4 py-2 text-white hover:text-orange-500"
              >
                о нас
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                onClick={() => {
                  setActiveLink("contact");
                  closeMobileMenu();
                }}
                className="block px-4 py-2 text-white hover:text-orange-500"
              >
                контакт
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
