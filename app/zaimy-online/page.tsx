import type { Metadata } from "next";
import { FC } from "react";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../data/microCompanies.json";
import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";

export const metadata: Metadata = {
  title: "Займы Онлайн и Микрокредиты в Казахстане | Zaimyinfo",
  description:
    "Быстрые займы и микрокредиты онлайн без отказа. Получите деньги на карту за 15 минут, сравните лучшие предложения.",
  robots: "follow, index",
  icons: {
    icon: "/favicon//favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

const Page: FC = () => {
  const normalizedEntries: Entry[] = normalizeEntries(microCompanies);

  const microcredits: Entry[] = normalizedEntries.filter(
    (entry) => entry.type === "microcredit"
  );

  return (
    <>
      <Hero
        img="/assets/zaimonline.jpg"
        title="Все займы и микрокредиты в Казахстане"
        description="Сравните все займы и микрокредиты в одном месте."
      />
      <Credits
        moreButton={false}
        filter={true}
        banks={microcredits}
        title="Zaimi Microcredits"
        button="Посмотреть все компании"
      />
    </>
  );
};

export default Page;
