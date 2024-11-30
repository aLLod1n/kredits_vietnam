import Hero from "@/components/section/Hero";
import Offers from "@/components/section/Offers";
import Cradits from "@/components/section/Cradits";
import BestOffers from "@/components/section/BestOffers";
import ApprovalSection from "@/components/section/ApprovalSection";
import FAQ1 from "@/components/section/FAQ1";
import Faq2 from "@/components/section/FAQ2";
import ExchangeRate from "@/components/section/ExchangeRate";
import Parser from "rss-parser";
import Calculator from "@/components/calculator/Calculator";
import { banks } from "../data/banks";
import Partners from "@/components/partners/Partners";

type Rates = { [key: string]: number };

export default async function HomePage() {
  const parser = new Parser();
  let rates: Rates = {};
  let error: string | null = null;

  try {
    // Fetch and parse the RSS feed
    const feed = await parser.parseURL(
      "https://nationalbank.kz/rss/rates_all.xml"
    );

    rates = feed.items.reduce((acc: Rates, item) => {
      const currencyCode = item.title ? item.title.split(" ")[0] : "Unknown";
      const rate = item.content ? parseFloat(item.content) : 0; // Fallback to 0 if invalid
      acc[currencyCode] = rate;
      return acc;
    }, {});
  } catch (err) {
    console.error("Failed to fetch rates:", err);
    error = "Failed to fetch rates.";
  }

  const currencies = ["EUR", "USD", "GBP", "CNY", "JPY", "CHF", "RUB"];

  return (
    <div className="relative">
      <Calculator />
      <Hero />
      <Partners />
      <Cradits
        banks={banks}
        title="Кредиты онлайн"
        button="Посмотреть все компании"
      />
      <Cradits
        banks={banks}
        title="Микрокредиты онлайн"
        button="Посмотреть все компании"
      />
      <Cradits banks={banks} title="Долгосрочные кредиты" button="" />
      <ExchangeRate rates={rates} currencies={currencies} error={error} />
      <BestOffers />
      <Offers />
      <ApprovalSection />
      <FAQ1 />
      <Faq2 />
    </div>
  );
}
