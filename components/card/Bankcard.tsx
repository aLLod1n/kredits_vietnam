"use client";

import { FC } from "react";
import ButtonSecondary from "../button/ButtonSecondary";
import Image from "next/image";

interface OrganizationInfo {
  phone: string;
  address: string;
  website: string;
  license: string;
  BIN: string;
}

interface BankDetails {
  product: string;
  amount: string;
  term: string;
  rate: string;
  repayment: string;
  GESV: string;
  advantages: string[];
  organization_info: OrganizationInfo;
  updated_at: string;
}

interface Bank {
  organization: string;
  name: string;
  icon: string;
  rating: number;
  details: BankDetails;
}

interface BankCardProps {
  bank: Bank;
}

const BankCard: FC<BankCardProps> = ({ bank }) => {
  return (
    <div className="p-6 bg-blue-500 shadow-md rounded-lg flex flex-col justify-between text-left text-white hover:shadow-lg transition-all">
      <div className="flex items-center justify-between gap-4 mb-4 border-b pb-4">
        <a
          href={bank?.details?.organization_info?.website}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Image
            src={bank.icon}
            alt={`${bank.name} logo`}
            className="w-12 h-12 rounded-full"
            width={48}
            height={48}
          />
        </a>
        <div className="flex flex-col flex-1">
          <a
            href={bank?.details?.organization_info?.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold text-white hover:underline mb-1"
          >
            {bank.name}
          </a>
          <div className="flex items-center text-sm">
            <span className="flex items-center">{bank?.rating} ⭐</span>
          </div>
        </div>
      </div>

      <div className="Base-styled__CardBody">
        <div className="Base-styled__ParameterBody mb-2">
          <span className="font-bold">Сумма</span>
          <span data-test="product-item-base-amount" className="ml-2">
            {bank?.details?.amount || "N/A"}
          </span>
        </div>
        <div className="Base-styled__ParameterBody mb-2">
          <span className="font-bold">Срок</span>
          <span data-test="product-item-base-period" className="ml-2">
            {bank?.details?.term || "N/A"}
          </span>
        </div>
        <div className="Base-styled__ParameterBody mb-2">
          <span className="font-bold">Ставка</span>
          <span data-test="product-item-base-rate" className="ml-2">
            {bank?.details?.rate || "N/A"}
          </span>
        </div>
      </div>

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
    </div>
  );
};

export default BankCard;
