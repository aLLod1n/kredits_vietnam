// src/components/Header.tsx

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation"; // Import hooks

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
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShowHeader(false);
      } else if (currentScrollY < lastScrollY) {
        setShowHeader(true);
      }

      if (mobileMenuOpen && currentScrollY > lastScrollY) {
        setMobileMenuOpen(false);
        setDropdownVisibleMobile(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY, mobileMenuOpen]);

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

  const [zaimySubMenuOpen, setZaimySubMenuOpen] = useState(false);

  const toggleZaimySubMenu = () => {
    setZaimySubMenuOpen(!zaimySubMenuOpen);
  };

  interface MenuClickHandler {
    (linkName: string): void;
  }

  const handleMenuClick: MenuClickHandler = (linkName) => {
    setActiveLink(linkName);
    closeMobileMenu();
  };

  // Scroll Handler
  const handleScrollToExchangeRates = (
    e: React.MouseEvent<HTMLParagraphElement, MouseEvent>
  ) => {
    e.preventDefault();
    const target = document.getElementById("exchange-rates");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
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
          aria-label="Navigate to Home"
          onClick={() => setActiveLink("")}
          className="flex items-center"
        >
          <Image
            alt="logo"
            src="/assets/Logo.png"
            height={70}
            width={70}
            loading="lazy"
          />
        </Link>

        <ul className="hidden lg:flex space-x-6 text-white items-center">
          <li
            className="relative group"
            onMouseEnter={() => setDropdownVisibleDesktop(true)}
            onMouseLeave={() => setDropdownVisibleDesktop(false)}
          >
            <Link
              href="/zaimy-online"
              aria-label="Navigate to Zaimy Online"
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

          {pathname === "/" && (
            <li>
              <p
                onClick={handleScrollToExchangeRates}
                className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
                  activeLink === "exchange-rates"
                    ? "text-orange-500"
                    : "text-white hover:text-orange-500"
                }`}
              >
                Курсы обмена
              </p>
            </li>
          )}

          <li>
            <Link
              href="/about"
              onClick={() => setActiveLink("about")}
              aria-label="Navigate to About"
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
              aria-label="Navigate to Contact"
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
            <li className="relative">
              <div className="flex items-center pr-2">
                <Link
                  href="/zaimy-online"
                  aria-label="Navigate to Zaimy Online"
                  onClick={() => handleMenuClick("zaimy-online")}
                  className={`
                    block px-4 py-2
                    ${
                      activeLink === "zaimy-online"
                        ? "text-orange-500"
                        : "text-white hover:text-orange-500"
                    }
                  `}
                >
                  Займы онлайн
                </Link>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleZaimySubMenu();
                  }}
                  className="text-white hover:text-orange-500"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-5 w-5 transition-transform duration-300 ${
                      zaimySubMenuOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </button>
              </div>

              <ul
                className={`
                  mt-2 ml-6 space-y-2
                  overflow-hidden
                  transition-all duration-300 ease-in-out
                  ${
                    zaimySubMenuOpen
                      ? "max-h-40 opacity-100"
                      : "max-h-0 opacity-0"
                  }
                `}
              >
                <li>
                  <Link
                    href="/zaimy-online/na-kartu"
                    aria-label="Navigate to Na Kartu"
                    onClick={() => handleMenuClick("na-kartu")}
                    className={`
                      block px-4 py-1
                      ${
                        activeLink === "na-kartu"
                          ? "text-orange-500"
                          : "text-white hover:text-orange-500"
                      }
                    `}
                  >
                    На карту
                  </Link>
                </li>
                <li>
                  <Link
                    href="/zaimy-online/bez-otkaza"
                    aria-label="Navigate to Bez Otkaza"
                    onClick={() => handleMenuClick("bez-otkaza")}
                    className={`
                      block px-4 py-1
                      ${
                        activeLink === "bez-otkaza"
                          ? "text-orange-500"
                          : "text-white hover:text-orange-500"
                      }
                    `}
                  >
                    Без отказа
                  </Link>
                </li>
                <li>
                  <Link
                    href="/zaimy-online/do-zarplaty"
                    aria-label="Navigate to Do Zarplaty"
                    onClick={() => handleMenuClick("do-zarplaty")}
                    className={`
                      block px-4 py-1
                      ${
                        activeLink === "do-zarplaty"
                          ? "text-orange-500"
                          : "text-white hover:text-orange-500"
                      }
                    `}
                  >
                    До зарплаты
                  </Link>
                </li>
                <li>
                  <Link
                    href="/zaimy-online/bez-procentov"
                    aria-label="Navigate to Bez Procentov"
                    onClick={() => handleMenuClick("bez-procentov")}
                    className={`
                      block px-4 py-1
                      ${
                        activeLink === "bez-procentov"
                          ? "text-orange-500"
                          : "text-white hover:text-orange-500"
                      }
                    `}
                  >
                    Без процентов
                  </Link>
                </li>
              </ul>
            </li>

            {/* New Exchange Rates Link */}
            {pathname === "/" && (
              <li>
                <p
                  onClick={handleScrollToExchangeRates}
                  className={`
                  block px-4 py-2
                  ${
                    activeLink === "exchange-rates"
                      ? "text-orange-500"
                      : "text-white hover:text-orange-500"
                  }
                `}
                >
                  Курсы обмена
                </p>
              </li>
            )}

            <li>
              <Link
                href="/about"
                onClick={() => handleMenuClick("about")}
                className={`
                  block px-4 py-2
                  ${
                    activeLink === "about"
                      ? "text-orange-500"
                      : "text-white hover:text-orange-500"
                  }
                `}
              >
                о нас
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                aria-label="Navigate to Contact"
                onClick={() => handleMenuClick("contact")}
                className={`
                  block px-4 py-2
                  ${
                    activeLink === "contact"
                      ? "text-orange-500"
                      : "text-white hover:text-orange-500"
                  }
                `}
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
