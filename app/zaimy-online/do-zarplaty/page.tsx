import { FC } from "react";
import type { Metadata } from "next";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../../data/microCompanies.json";
import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";

export const metadata: Metadata = {
  title:
    "Деньги до зарплаты: Займ без справок и поручителей 24/7 | Zaimyinfo.kz",
  description:
    "Получите деньги до зарплаты без справок и поручителей. Сравните онлайн займы с быстрым одобрением и получите деньги на карту за 5 минут!",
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
        img="/assets/money.webp"
        title="Займы до зарплаты — быстрое решение финансовых трудностей"
        description="Нужны деньги до следующей зарплаты? Узнайте, как получить займ на выгодных условиях за считанные минуты."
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
