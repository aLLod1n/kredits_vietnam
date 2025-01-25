import { FC } from "react";
import type { Metadata } from "next";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../../data/microCompanies.json";

import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";

export const metadata: Metadata = {
  title: "Займ без процентов 24/7:  Займы без комиссии | Zaimyinfo.kz",
  description:
    "Выберите займ без процентов в Казахстане. Быстрое оформление и деньги на карту без переплат и скрытых комиссий — доступно 24/7!",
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
  .slice(8, 16);

  return (
    <>
      <Hero
        img="/assets/bez procentov.svg"
        alt="Первый займ без процентов онлайн"
        title="Займы без процентов — бесплатное кредитование для новых клиентов"
        description="Возьмите первый займ без переплат! Узнайте, какие МФО предлагают деньги без процентов и скрытых комиссий."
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
