import React from "react";
import About from "@/components/about/About";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "О нас | Zaimyinfo.Kz",
  description:
    "Эксперты в области онлайн-кредитования, помогаем выбрать лучшие займы в Казахстане.",
  robots: "follow, index",
  icons: {
    icon: "/favicon//favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

const page = () => {
  return <About />;
};

export default page;
