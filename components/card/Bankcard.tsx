"use client";

import { FC } from "react";
import ButtonSecondary from "../button/ButtonSecondary";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { addBank, removeBank } from "../../store/slices/comparisonSlice";
import { RootState } from "../../store/store";
import Link from "next/link";

interface Bank {
  slug: string;
  organization?: string;
  name: string;
  icon?: string;
  rating?: string;
  details?: {
    product?: string;
    description?: string;
    amount?: string;
    term?: string;
    rate?: string;
    GESV?: string;
    repayment?: string;
    advantages?: string[];
    organization_info?: {
      address?: string;
      phone?: string;
      website?: string;
    };
    updated_at?: string;
  };
}

interface BankCardProps {
  bank: Bank;
  setBank: (bank: Bank) => void;
  togglePopup: () => void;
}

interface Bank {
  name: string;
}

const BankCard: FC<BankCardProps> = ({ bank, setBank, togglePopup }) => {
  const dispatch = useDispatch();
  const selectedBanks = useSelector(
    (state: RootState) => state.comparison.selectedBanks
  );

  const isSelected = selectedBanks.some((b) => b.name === bank.name);

  const handleCheckboxChange = () => {
    if (isSelected) {
      if (bank.name) {
        dispatch(removeBank(bank.name));
      }
    } else {
      dispatch(addBank(bank));
    }
  };

  return (
    <div className="p-6 bg-blue-500 shadow-md rounded-lg flex flex-col justify-between text-left text-white hover:shadow-lg transition-all">
      <div className="flex items-center justify-between gap-4 mb-4 border-b pb-4">
        <Link
          href={`/zaimy-online/${bank?.slug}`}
          passHref
          rel="noopener noreferrer"
          className="block"
        >
          <Image
            src={bank.icon || "/default-icon.png"}
            alt={`${bank.name} logo`}
            className="rounded-full"
            width={48}
            height={48}
          />
        </Link>
        <div className="flex flex-col flex-1">
          <Link
            href={`/zaimy-online/${bank?.slug}`}
            passHref
            rel="noopener noreferrer"
            className="text-lg font-bold text-white hover:underline mb-1"
          >
            {bank.name}
          </Link>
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
          onClick={() => {
            setBank(bank);
            togglePopup();
          }}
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
      <div className="mt-4 border-t border-white pt-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={handleCheckboxChange}
            className="form-checkbox mr-2 w-5 h-5"
          />
          <span>Добавить в сравнение</span>
        </label>
      </div>
    </div>
  );
};

export default BankCard;
