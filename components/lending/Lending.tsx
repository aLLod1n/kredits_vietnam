"use client";
import React, { useState } from "react";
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
import { banks } from "@/data/banks";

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
  const firstFourMicro = microCompanies.slice(0, 4).map((item) => ({
    ...item,
    slug: item.slug || "",
  }));
  const fourUniqueBanks = banks
    .filter(
      (bank, index, self) =>
        self.findIndex((b) => b.bank === bank.bank) === index
    )
    .map((bank) => ({
      ...bank,
      name: bank.bank,
      slug: "slug" in bank && typeof bank.slug === "string" ? bank.slug : "",
    }))
    .slice(0, 4);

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
