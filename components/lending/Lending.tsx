"use client";
import React from "react";
import Calculator from "@/components/calculator/Calculator";
import Hero from "@/components/lending/section/Hero";
import Partners from "@/components/partners/Partners";
import Cradits from "@/components/lending/section/Cradits";
import ExchangeRate from "@/components/lending/section/ExchangeRate";
import BestOffers from "@/components/lending/section/BestOffers";
import Offers from "@/components/lending/section/Offers";
import ApprovalSection from "@/components/lending/section/ApprovalSection";
import FAQ1 from "@/components/lending/section/FAQ1";
import Faq2 from "@/components/lending/section/FAQ2";
import { banks } from "@/data/banks";
import { useFade } from "@/hooks/useFade";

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
  return (
    <div className="relative">
      <Calculator />
      <Hero img="/assets/hero.jpg" />
      <Partners />
      <Cradits
        filter={false}
        banks={banks}
        title="Кредиты онлайн"
        button="Посмотреть все компании"
      />
      <Cradits
        filter={false}
        banks={banks}
        title="Микрокредиты онлайн"
        button="Посмотреть все компании"
      />
      <Cradits
        banks={banks}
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
