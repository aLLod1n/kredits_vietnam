"use client";

import { useMemo } from "react";
import { getScrollAnimation } from "@/lib/utils";
import BankCard from "../card/Bankcard";
import ButtonPrimary from "../button/ButtonPrimary";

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
];

const Microcredits = () => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto flex flex-col items-center"
      id="banks"
    >
      <h2 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-8">
      Микрокредиты онлайн
      </h2>
      <p className="text-base text-gray-600 leading-relaxed mb-6 border-b border-gray-300 pb-2">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere vitae
        laborum voluptates aut ea rerum esse qui, quo alias possimus, quam
        aliquid nam, earum suscipit non magnam tempora itaque corporis.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {banks.map((bank) => (
          <BankCard key={bank.name} bank={bank} />
        ))}
      </div>
      <div className="flex justify-center">
        <ButtonPrimary>Посмотреть все банки</ButtonPrimary>
      </div>
    </div>
  );
};

export default Microcredits;
