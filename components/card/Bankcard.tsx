"use client";

import { FC } from "react";
import { useMemo } from "react";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "../ScrollAnimationWrapper";
import { getScrollAnimation } from "@/lib/utils";
import ButtonSecondary from "../button/ButtonSecondary";
import Image from "next/image";

interface Bank {
  name: string;
  logoUrl: string;
  link: string;
  rating: number;
  amountRange: string;
  terms: string;
  rate: string;
}

interface BankCardProps {
  bank: Bank;
}

const BankCard: FC<BankCardProps> = ({ bank }) => {
  const scrollAnimation = useMemo(() => getScrollAnimation(), []);
  return (
    <ScrollAnimationWrapper>
      <motion.div
        variants={scrollAnimation}
        style={{ backgroundColor: "rgb(0, 175, 202)" }}
        className="p-6 shadow-md rounded-lg flex flex-col justify-between text-left text-white hover:shadow-lg transition-all"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-4 border-b pb-4">
          <a
            href={bank.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Image
              src={bank.logoUrl}
              alt={`${bank.name} logo`}
              className="w-12 h-12 rounded-full"
              width={48}
              height={48}
            />
          </a>
          <div className="flex flex-col flex-1">
            <a
              href={bank.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-bold text-white hover:underline mb-1"
            >
              {bank.name}
            </a>
            <div className="flex items-center text-sm">
              <span className="flex items-center">{bank.rating} ⭐</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="Base-styled__CardBody">
          <div className="Base-styled__ParameterBody mb-2">
            <span className="font-bold">Сумма</span>
            <span data-test="product-item-base-amount" className="ml-2">
              {bank.amountRange}
            </span>
          </div>
          <div className="Base-styled__ParameterBody mb-2">
            <span className="font-bold">Срок</span>
            <span data-test="product-item-base-period" className="ml-2">
              {bank.terms}
            </span>
          </div>
          <div className="Base-styled__ParameterBody">
            <span className="font-bold">Ставка</span>
            <span data-test="product-item-base-rate" className="ml-2">
              {bank.rate}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4">
          <div
            className="p-2 rounded-full hover:bg-gray-200 transition-all cursor-pointer"
            title="More details"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
            >
              <path
                fill="#162136"
                fillRule="evenodd"
                d="M13 8c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .4 1 1m9 4c0-5.5-4.5-10-10-10S2 6.5 2 12s4.5 10 10 10 10-4.5 10-10m-2 0c0 4.4-3.6 8-8 8s-8-3.6-8-8 3.6-8 8-8 8 3.6 8 8m-7 4v-5c0-.6-.4-1-1-1s-1 .4-1 1v5c0 .6.4 1 1 1s1-.4 1-1"
                clipRule="evenodd"
              ></path>
            </svg>
          </div>
          <ButtonSecondary>Подать заявку</ButtonSecondary>
        </div>
      </motion.div>
    </ScrollAnimationWrapper>
  );
};

export default BankCard;
