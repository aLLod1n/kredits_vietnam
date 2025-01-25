import { FC } from "react";
import type { Metadata } from "next";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../../data/microCompanies.json";
import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";

export const metadata: Metadata = {
  title: "Займ без отказа 24/7: Мгновенное одобрение на Zaimyinfo.kz",
  description:
    "Оформите займ без отказа в Казахстане с моментальным одобрением и быстрым получением денег на карту. Доступно круглосуточно!",
  robots: "follow, index",
  icons: {
    icon: "/favicon//favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

const Page: FC = () => {
  const normalizedEntries: Entry[] = normalizeEntries(microCompanies);

  const microcredits: Entry[] = normalizedEntries
    .filter((entry) => entry.type === "microcredit")
    .slice(0, 8);
    
  return (
    <>
      <Hero
        img="/assets/bez otkaza.svg"
        alt="Моментальный займ без отказа на карту"
        title="Займы без отказа — получите деньги в любое время"
        description="Максимальный шанс одобрения! Узнайте, как получить займ без отказа даже при плохой кредитной истории."
      />
      <Credits
        moreButton={false}
        filter={true}
        banks={microcredits}
        title=""
        button="Посмотреть все компании"
      />
    </>
  );
};

export default Page;
