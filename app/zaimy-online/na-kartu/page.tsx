import { FC } from "react";
import type { Metadata } from "next";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../../data/microCompanies.json";
import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";

export const metadata: Metadata = {
  title: "Займы на карту — Быстрое оформление | Zaimyinfo",
  description:
    "Оформите займ онлайн и получите деньги на карту за 15 минут. Простые условия и высокий процент одобрения!",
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
        img="/assets/tcards.webp"
        title="Займы на карту — быстрые переводы без лишних сложностей"
        description="Оформите займ онлайн и получите деньги прямо на свою банковскую карту в течение нескольких минут."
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
