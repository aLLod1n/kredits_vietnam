"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Link as LinkScroll } from "react-scroll";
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
        style={{ backgroundColor: "rgb(0, 175, 202)" }}
        className={
          "fixed top-0 w-full z-30 bg-white/90 backdrop-blur-sm transition-all " +
          (scrollActive ? " shadow-md pt-0" : " pt-4")
        }
      >
        <nav className="max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto grid grid-flow-col py-3 sm:py-4">
          <div
            className="col-start-1 col-end-2 flex items-center cursor-pointer hover:opacity-80 duration-200"
            onClick={() => window.location.reload()}
          >
            <Image alt="logo" src="/assets/Logo.png" className="h-16 w-auto" />
          </div>
          <ul className="hidden lg:flex col-end-8 text-black-500 items-center relative">
            <li
              className="relative group"
              onMouseEnter={() => setDropdownVisible(true)}
              onMouseLeave={() => setDropdownVisible(false)}
            >
              <LinkScroll
                activeClass="active"
                to="testimoni"
                spy={true}
                smooth={true}
                duration={1000}
                onSetActive={() => {
                  setActiveLink("testimoni");
                }}
                className={
                  "px-4 py-2 mx-2 cursor-pointer animation-hover inline-block relative" +
                  (activeLink === "testimoni"
                    ? " text-orange-500 animation-active "
                    : " text-black hover:text-orange-500 ")
                }
              >
                Займы онлайн
              </LinkScroll>
              {dropdownVisible && (
                <ul className="absolute top-full left-0 bg-white shadow-lg rounded-lg w-52 border border-gray-300 z-50">
                  <li className="px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition duration-200 ease-in-out cursor-pointer">
                    <Link href="/option1">Option 1</Link>
                  </li>
                  <li className="px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition duration-200 ease-in-out cursor-pointer">
                    <Link href="/option2">Option 2</Link>
                  </li>
                  <li className="px-4 py-3 text-sm font-medium text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition duration-200 ease-in-out cursor-pointer">
                    <Link href="/option3">Option 3</Link>
                  </li>
                </ul>
              )}
            </li>
            <LinkScroll
              activeClass="active"
              to="testimoni"
              spy={true}
              smooth={true}
              duration={1000}
              onSetActive={() => {
                setActiveLink("testimoni");
              }}
              className={
                "px-4 py-2 mx-2 cursor-pointer animation-hover inline-block relative" +
                (activeLink === "testimoni"
                  ? " text-orange-500 animation-active "
                  : " text-black hover:text-orange-500 ")
              }
            >
              mikrokrediti
            </LinkScroll>
            <LinkScroll
              activeClass="active"
              to="about"
              spy={true}
              smooth={true}
              duration={1000}
              onSetActive={() => {
                setActiveLink("about");
              }}
              className={
                "px-4 py-2 mx-2 cursor-pointer animation-hover inline-block relative" +
                (activeLink === "about"
                  ? " text-orange-500 animation-active "
                  : " text-black hover:text-orange-500 ")
              }
            >
              о нас
            </LinkScroll>
            <LinkScroll
              activeClass="active"
              to="testimoni"
              spy={true}
              smooth={true}
              duration={1000}
              onSetActive={() => {
                setActiveLink("testimoni");
              }}
              className={
                "px-4 py-2 mx-2 cursor-pointer animation-hover inline-block relative" +
                (activeLink === "testimoni"
                  ? " text-orange-500 animation-active "
                  : " text-black hover:text-orange-500 ")
              }
            >
              контакт
            </LinkScroll>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
