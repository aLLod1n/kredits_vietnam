"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import { getScrollAnimation } from "@/lib/utils";
import BankCard from "../card/Bankcard";
import ButtonPrimary from "../button/ButtonPrimary";
import Link from "next/link";

interface Bank {
  name: string;
  logoUrl: string;
  link: string;
  rating: number;
  amountRange: string;
  terms: string;
  rate: string;
}

interface CraditsProps {
  banks: Bank[];
  title: string;
  button: string;
}

const Cradits = ({ banks, title, button }: CraditsProps) => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);

  return (
    <ScrollAnimationWrapper>
      <motion.div
        variants={scrollAnimation}
        className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto flex flex-col items-center"
        id="banks"
      >
        <h2 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-8">
          {title}
        </h2>
        <p className="text-base text-gray-600 leading-relaxed mb-6 border-b border-gray-300 pb-2">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere vitae
          laborum voluptates aut ea rerum esse qui, quo alias possimus, quam
          aliquid nam, earum suscipit non magnam tempora itaque corporis.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {banks?.map((bank) => (
            <BankCard key={bank.name} bank={bank} />
          ))}
        </div>
        <Link href="/zaimy-online" className="flex justify-center">
          {button && <ButtonPrimary>{button}</ButtonPrimary>}
        </Link>
      </motion.div>
    </ScrollAnimationWrapper>
  );
};

export default Cradits;
