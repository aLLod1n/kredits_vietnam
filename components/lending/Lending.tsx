// src/pages/lending.tsx

"use client";

import React from "react";
import Calculator from "@/components/calculator/Calculator";
import Hero from "@/components/lending/section/Hero";
import Partners from "@/components/partners/Partners";
import Cradits from "@/components/lending/section/Credits";
import ExchangeRate from "@/components/lending/section/ExchangeRate";
import BestOffers from "@/components/lending/section/BestOffers";
import Offers from "@/components/lending/section/Offers";
import ApprovalSection from "@/components/lending/section/ApprovalSection";
import FAQ1 from "@/components/lending/section/FAQ1";
import Faq2 from "@/components/lending/section/FAQ2";
import { useFade } from "@/hooks/useFade";
import microCompanies from "@/data/microCompanies.json";
import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";

const Lending = ({
  rates,
  currencies,
  error,
}: {
  rates: { [key: string]: number };
  currencies: string[];
  error: string | null;
}) => {
  useFade({ direction: "up", options: [".fade-up"] });

  const normalizedEntries: Entry[] = normalizeEntries(microCompanies);

  const microcredits: Entry[] = normalizedEntries.filter(
    (entry) => entry.type === "microcredit"
  );

  const banks: Entry[] = normalizedEntries.filter(
    (entry) => entry.type === "bank"
  );

  const firstFourMicro = microcredits.slice(0, 4).map((item) => ({
    ...item,
    name: item.name || "Unnamed Microcredit",
    slug: item.slug || "#",
  }));

  const uniqueBanksMap = new Map<string, Entry>();
  banks.forEach((bank) => {
    if (!uniqueBanksMap.has(bank.name)) {
      uniqueBanksMap.set(bank.name, bank);
    }
  });
  const uniqueBanks = Array.from(uniqueBanksMap.values());

  const fourUniqueBanks = uniqueBanks.slice(0, 4).map((bank) => ({
    ...bank,
    name: bank.name || "Unnamed Bank",
    slug: bank.slug || "#",
  }));  

  return (
    <div className="relative">
      <Calculator />
      <Hero img="/assets/hero.jpg" />
      <Partners />

      <Cradits
        moreButton={true}
        filter={false}
        banks={firstFourMicro}
        title="Кредиты онлайн"
        button="Посмотреть все компании"
      />

      <Cradits
        moreButton={true}
        filter={false}
        banks={firstFourMicro}
        title="Микрокредиты онлайн"
        button="Посмотреть все компании"
      />

      <Cradits
        moreButton={true}
        banks={fourUniqueBanks}
        title="Долгосрочные кредиты"
        button=""
        filter={false}
      />

      <ExchangeRate rates={rates} currencies={currencies} error={error} />
      <BestOffers />
      <Offers />
      <ApprovalSection />
      <FAQ1 />
      <Faq2 />
    </div>
  );
};

export default Lending;
