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

  const banks = [
    {
      name: "Bank of America",
      logoUrl: "/assets/Free.png",
      details: ["Low interest rates", "Multiple loan options", "Global access"],
      rating: 4.5,
      amountRange: "$10,000 - $1,000",
      terms: "5 - 25 years",
      rate: "2.3",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Chase Bank",
      logoUrl: "/assets/Free.png",
      details: ["High savings rates", "No ATM fees", "Exclusive rewards"],
      rating: 4.4,
      amountRange: "$5,000 - $500,000",
      terms: "1 - 15 years",
      rate: "3.1",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Wells Fargo",
      logoUrl: "/assets/Free.png",
      details: ["Student loan options", "Low fees", "Wide branch network"],
      rating: 4.2,
      amountRange: "$1,000 - $250,000",
      terms: "6 months - 10 years",
      rate: "3.8",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Citibank",
      logoUrl: "/assets/Free.png",
      details: ["Credit card benefits", "Travel protection", "Global reach"],
      rating: 4.1,
      amountRange: "$2,000 - $300,000",
      terms: "1 - 20 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
  ];

  return (
    <div className="relative">
      <aside className="sticky top-1/4">
        <Calculator />
      </aside>
      <Hero />
      <ExchangeRate rates={rates} currencies={currencies} error={error} />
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
      <BestOffers />
      <Offers />
      <ApprovalSection />
      <FAQ1 />
      <Faq2 />
    </div>
  );
}
