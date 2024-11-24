"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { getScrollAnimation } from "@/lib/utils";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import ButtonPrimary from "../button/ButtonPrimary";

const banks = [
  {
    name: "Bank of America",
    details: [
      "Low interest rates",
      "Multiple loan options",
      "24/7 customer support",
    ],
    buttonText: "Learn More",
  },
  {
    name: "Chase Bank",
    details: ["High savings APY", "Custom financial plans", "Mobile banking"],
    buttonText: "View Details",
  },
  {
    name: "Wells Fargo",
    details: ["Wide branch network", "Low overdraft fees", "Student loans"],
    buttonText: "Get Started",
  },
  {
    name: "Citibank",
    details: ["Flexible credit cards", "Global ATM access", "Travel rewards"],
    buttonText: "Apply Now",
  },
  {
    name: "Capital One",
    details: ["No annual fees", "Business banking", "Free credit monitoring"],
    buttonText: "Sign Up",
  },
  {
    name: "HSBC",
    details: ["International accounts", "Premium rewards", "Low transfer fees"],
    buttonText: "Explore",
  },
  {
    name: "PNC Bank",
    details: [
      "Customizable accounts",
      "Great mortgage rates",
      "Personal loans",
    ],
    buttonText: "Discover",
  },
  {
    name: "TD Bank",
    details: ["Convenient hours", "Cashback offers", "Student accounts"],
    buttonText: "Join Us",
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
        {banks.map((bank, index) => (
          <ScrollAnimationWrapper key={bank.name}>
            <motion.div
            style={{ backgroundColor: "rgb(0, 175, 202)" }}
              className="p-6 bg-white-300 shadow-md rounded-lg flex flex-col justify-between text-center font-medium text-black-500 hover:shadow-lg transition-all"
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.2 },
              }}
            >
              <h4 className="text-lg font-bold mb-4">{bank.name}</h4>
              <ul className="text-sm mb-4">
                {bank.details.map((detail, idx) => (
                  <li key={idx} className="mb-2">
                    - {detail}
                  </li>
                ))}
              </ul>
              <ButtonPrimary>{bank.buttonText}</ButtonPrimary>
            </motion.div>
          </ScrollAnimationWrapper>
        ))}
      </div>
    </div>
  );
};

export default BankList;
