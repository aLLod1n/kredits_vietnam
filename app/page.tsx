import Hero from "@/components/section/Hero";
import Offers from "@/components/section/Offers";
import Cradits from "@/components/section/Cradits";
import BestOffers from "@/components/section/BestOffers";
import TopBanks from "@/components/section/TopBanks";
import ApprovalSection from "@/components/section/ApprovalSection";
import FAQ1 from "@/components/section/FAQ1";
import Faq2 from "@/components/section/FAQ2";

export default function Home() {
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
    <>
      <Hero />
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
      {/* <TopBanks /> */}
      <Offers />
      <ApprovalSection />
      <FAQ1 />
      <Faq2 />
    </>
  );
}
