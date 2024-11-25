"use client";

import { useMemo } from "react";
import { getScrollAnimation } from "@/lib/utils";
import BankCard from "../card/Bankcard";

const banks = [
  {
    name: "Bank of America",
    logoUrl: "/assets/Free.png",
    details: ["Low interest rates", "Multiple loan options", "Global access"],
    rating: 4.5,
    amountRange: "$10,000 - $1,000",
    terms: "5 - 25 years",
    rate: "2.3% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "Chase Bank",
    logoUrl: "/assets/Free.png",
    details: ["High savings rates", "No ATM fees", "Exclusive rewards"],
    rating: 4.4,
    amountRange: "$5,000 - $500,000",
    terms: "1 - 15 years",
    rate: "3.1% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "Wells Fargo",
    logoUrl: "/assets/Free.png",
    details: ["Student loan options", "Low fees", "Wide branch network"],
    rating: 4.2,
    amountRange: "$1,000 - $250,000",
    terms: "6 months - 10 years",
    rate: "3.8% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "Citibank",
    logoUrl: "/assets/Free.png",
    details: ["Credit card benefits", "Travel protection", "Global reach"],
    rating: 4.1,
    amountRange: "$2,000 - $300,000",
    terms: "1 - 20 years",
    rate: "3.5% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "Capital One",
    logoUrl: "/assets/Free.png",
    details: ["Cashback cards", "No annual fees", "Easy approvals"],
    rating: 4.3,
    amountRange: "$500 - $200,000",
    terms: "2 - 10 years",
    rate: "4.0% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "US Bank",
    logoUrl: "/assets/Free.png",
    details: ["Personalized service", "Flexible options", "Online tools"],
    rating: 4.6,
    amountRange: "$1,500 - $400,000",
    terms: "3 - 20 years",
    rate: "2.9% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "PNC Bank",
    logoUrl: "/assets/Free.png",
    details: ["Student-friendly plans", "Mobile app", "Low maintenance fees"],
    rating: 4.0,
    amountRange: "$3,000 - $150,000",
    terms: "1 - 12 years",
    rate: "4.1% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "Ally Bank",
    logoUrl: "/assets/Free.png",
    details: ["Online savings", "High APY", "User-friendly app"],
    rating: 4.7,
    amountRange: "$500 - $100,000",
    terms: "1 - 5 years",
    rate: "3.0% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "TD Bank",
    logoUrl: "/assets/Free.png",
    details: ["Convenient hours", "Great customer support", "Flexible loans"],
    rating: 4.3,
    amountRange: "$5,000 - $250,000",
    terms: "2 - 18 years",
    rate: "3.7% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "BB&T Bank",
    logoUrl: "/assets/Free.png",
    details: ["Customizable accounts", "Personalized solutions", "Low fees"],
    rating: 4.1,
    amountRange: "$1,000 - $200,000",
    terms: "6 months - 8 years",
    rate: "3.9% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "SunTrust Bank",
    logoUrl: "/assets/Free.png",
    details: ["Online-only benefits", "Low interest loans", "Free checks"],
    rating: 4.4,
    amountRange: "$1,500 - $350,000",
    terms: "2 - 20 years",
    rate: "2.8% APR",
    link: "https://example.com/bank-of-america",
  },
  {
    name: "Regions Bank",
    logoUrl: "/assets/Free.png",
    details: ["Small business loans", "Home equity", "Low down payments"],
    rating: 4.5,
    amountRange: "$2,000 - $600,000",
    terms: "1 - 25 years",
    rate: "3.2% APR",
    link: "https://example.com/bank-of-america",
  },
];

const BankList = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto"
      id="banks"
    >
      <h3 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 text-center mb-8">
        Partner Banks
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {banks.map((bank) => (
          <BankCard key={bank.name} bank={bank} />
        ))}
      </div>
    </div>
  );
};

export default BankList;
