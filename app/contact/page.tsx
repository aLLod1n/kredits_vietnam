import Contact from "@/components/contact/Contact";
import React from "react";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты | Zaimyinfo.Kz",
  description: "Свяжитесь с нами для консультаций по выбору онлайн-займов.",
  robots: "follow, index",
  icons: {
    icon: "/favicon//favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

const page = () => {
  return <Contact />;
};

export default page;
