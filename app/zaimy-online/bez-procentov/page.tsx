import { FC } from "react";
import type { Metadata } from "next";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../../data/microCompanies.json";

import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";

export const metadata: Metadata = {
  title: "Займы без процентов — Первый займ бесплатно | Zaimyinfo",
  description:
    "Возьмите первый займ без переплат! Сравните МФО Казахстана, где можно получить деньги без процентов.",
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
        img="/assets/dowtrand.webp"
        title="Займы без процентов — бесплатное кредитование для новых клиентов"
        description="Возьмите первый займ без переплат! Узнайте, какие МФО предлагают деньги без процентов и скрытых комиссий."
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
