import React from "react";
import Credits from "@/components/lending/section/Cradits";
import Hero from "@/components/lending/section/Hero";

const page = () => {
  const banks = [
    {
      name: "Bank of Amehvjrica",
      logoUrl: "/assets/Free.png",
      details: ["Low interest rates", "Multiple loan options", "Global access"],
      rating: 4.5,
      amountRange: "$10,000 - $1,000",
      terms: "5 - 25 years",
      rate: "2.3",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Chase Bajbhynk",
      logoUrl: "/assets/Free.png",
      details: ["High savings rates", "No ATM fees", "Exclusive rewards"],
      rating: 4.4,
      amountRange: "$5,000 - $500,000",
      terms: "1 - 15 years",
      rate: "3.1",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Wells Fanlubrgo",
      logoUrl: "/assets/Free.png",
      details: ["Student loan options", "Low fees", "Wide branch network"],
      rating: 4.2,
      amountRange: "$1,000 - $250,000",
      terms: "6 months - 10 years",
      rate: "3.8",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Citijbjbank",
      logoUrl: "/assets/Free.png",
      details: ["Credit card benefits", "Travel protection", "Global reach"],
      rating: 4.1,
      amountRange: "$2,000 - $300,000",
      terms: "1 - 20 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Bank of Amerjnjica",
      logoUrl: "/assets/Free.png",
      details: ["Low interest rates", "Multiple loan options", "Global access"],
      rating: 4.5,
      amountRange: "$10,000 - $1,000",
      terms: "5 - 25 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Chase Bank",
      logoUrl: "/assets/Free.png",
      details: ["High savings rates", "No ATM fees", "Exclusive rewards"],
      rating: 4.4,
      amountRange: "$5,000 - $500,000",
      terms: "1 - 15 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Wells Fandirgo",
      logoUrl: "/assets/Free.png",
      details: ["Student loan options", "Low fees", "Wide branch network"],
      rating: 4.2,
      amountRange: "$1,000 - $250,000",
      terms: "6 months - 10 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Citibakmnink",
      logoUrl: "/assets/Free.png",
      details: ["Credit card benefits", "Travel protection", "Global reach"],
      rating: 4.1,
      amountRange: "$2,000 - $300,000",
      terms: "1 - 20 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Bank of Amefkklrica",
      logoUrl: "/assets/Free.png",
      details: ["Low interest rates", "Multiple loan options", "Global access"],
      rating: 4.5,
      amountRange: "$10,000 - $1,000",
      terms: "5 - 25 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Chase Baslnk",
      logoUrl: "/assets/Free.png",
      details: ["High savings rates", "No ATM fees", "Exclusive rewards"],
      rating: 4.4,
      amountRange: "$5,000 - $500,000",
      terms: "1 - 15 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Wells Fagmrgo",
      logoUrl: "/assets/Free.png",
      details: ["Student loan options", "Low fees", "Wide branch network"],
      rating: 4.2,
      amountRange: "$1,000 - $250,000",
      terms: "6 months - 10 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Citigjbank",
      logoUrl: "/assets/Free.png",
      details: ["Credit card benefits", "Travel protection", "Global reach"],
      rating: 4.1,
      amountRange: "$2,000 - $300,000",
      terms: "1 - 20 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Bank of America",
      logoUrl: "/assets/Free.png",
      details: ["Low interest rates", "Multiple loan options", "Global access"],
      rating: 4.5,
      amountRange: "$10,000 - $1,000",
      terms: "5 - 25 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Chase Bank",
      logoUrl: "/assets/Free.png",
      details: ["High savings rates", "No ATM fees", "Exclusive rewards"],
      rating: 4.4,
      amountRange: "$5,000 - $500,000",
      terms: "1 - 15 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Wells Fargo",
      logoUrl: "/assets/Free.png",
      details: ["Student loan options", "Low fees", "Wide branch network"],
      rating: 4.2,
      amountRange: "$1,000 - $250,000",
      terms: "6 months - 10 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Citibanrrk",
      logoUrl: "/assets/Free.png",
      details: ["Credit card benefits", "Travel protection", "Global reach"],
      rating: 4.1,
      amountRange: "$2,000 - $300,000",
      terms: "1 - 20 years",
      rate: "3.5",
      link: "https://example.com/bank-of-america",
    },
    {
      name: "Citiban",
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
    <div>
      <Hero img="/assets/zaimonline.jpg" />
      <Credits
        filter={true}
        banks={banks}
        title="zaimi microcredits"
        button="Посмотреть все компании"
      />
    </div>
  );
};

export default page;
