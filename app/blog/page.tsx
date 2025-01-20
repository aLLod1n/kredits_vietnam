import Blog from "@/components/blog/Blog";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Блог | Zaimyinfo.Kz",
  description:
    "Читайте наш блог для полезных советов и обзоров по онлайн-кредитованию.",
  robots: "follow, index",
  icons: {
    icon: "/favicon//favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

const page = () => {
  return <Blog />;
};

export default page;
