"use client";

import { useState } from "react";
import BankCard from "../../card/Bankcard";
import ButtonPrimary from "../../button/ButtonPrimary";
import Link from "next/link";
import ButtonSecondary from "../../button/ButtonSecondary";
import Filter from "@/components/filter/Filter";
import Popup from "@/components/popup/Popup";

interface Bank {
  organization?: string;
  name?: string;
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

interface CraditsProps {
  banks: Bank[];
  title: string;
  button: string;
  filter: boolean;
  setBank: (bank: Bank) => void;
  togglePopup: () => void;
}

const Cradits = ({ banks, title, button, filter }: CraditsProps) => {
  const [showPopup, setShowPopup] = useState(false);
  const [bank, setBank] = useState<{
    icon?: string;
    name?: string;
    details?: {
      product?: string;
      amount?: string;
      term?: string;
      rate?: string;
      GESV?: string;
      organization_info?: {
        address?: string;
        phone?: string;
        website?: string;
      };
      advantages?: string[];
    };
  } | null>(null);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  return (
    <>
      <div
        className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto flex flex-col fade-up"
        id="banks"
      >
        <h2 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-8">
          {title}
        </h2>
        <p className="text-base text-gray-600 leading-relaxed mb-6  pb-2">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere vitae
          laborum voluptates aut ea rerum esse qui, quo alias possimus, quam
          aliquid nam, earum suscipit non magnam tempora itaque corporis.
        </p>
        {filter && <Filter />}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {banks?.map((bank, index) => (
            <BankCard
              key={`${bank.name} + ${index}`}
              bank={bank}
              setBank={setBank}
              togglePopup={togglePopup}
            />
          ))}
        </div>
        <Link href="/zaimy-online" className="flex justify-center">
          {button && (
            <ButtonPrimary className="w-full bg-white text-black border border-blue-500">
              {button}
            </ButtonPrimary>
          )}
        </Link>
      </div>
      <Popup isVisible={showPopup} onClose={togglePopup}>
        <header className="border-b pb-4 flex items-center gap-4">
          <div className="w-16 h-16 bg-gray-100 flex items-center justify-center rounded-full">
            <img
              src={bank?.icon || "/default-icon.png"}
              alt={bank?.name}
              className="w-12 h-12 object-contain"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{bank?.name}</h2>
            <p className="text-sm text-gray-500">{bank?.details?.product}</p>
          </div>
        </header>
        <div className="mt-6">
          <details className="border rounded-lg mb-4">
            <summary className="p-4 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
              Условия
            </summary>
            <div className="p-4 space-y-2">
              <p>
                <strong>Сумма:</strong> {bank?.details?.amount || "N/A"}
              </p>
              <p>
                <strong>Срок:</strong> {bank?.details?.term || "N/A"}
              </p>
              <p>
                <strong>Ставка:</strong> {bank?.details?.rate || "N/A"}
              </p>
              <p>
                <strong>ГЭСВ:</strong> {bank?.details?.GESV || "N/A"}
              </p>
            </div>
          </details>

          <details className="border rounded-lg mb-4">
            <summary className="p-4 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
              Об организации
            </summary>
            <div className="p-4 space-y-2">
              <p>
                <strong>Адрес:</strong>{" "}
                {bank?.details?.organization_info?.address || "N/A"}
              </p>
              <p>
                <strong>Телефон:</strong>{" "}
                {bank?.details?.organization_info?.phone || "N/A"}
              </p>
              <p>
                <strong>Веб-сайт:</strong>{" "}
                <a
                  href={bank?.details?.organization_info?.website || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  {bank?.details?.organization_info?.website || "N/A"}
                </a>
              </p>
            </div>
          </details>

          {bank?.details?.advantages && bank.details.advantages.length > 0 && (
            <details className="border rounded-lg mb-4">
              <summary className="p-4 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                Преимущества
              </summary>
              <div className="p-4 space-y-2">
                <ul className="list-disc pl-6 text-gray-700">
                  {bank?.details.advantages.map((adv: string, idx: number) => (
                    <li key={idx}>{adv}</li>
                  ))}
                </ul>
              </div>
            </details>
          )}
        </div>
        <footer className="border-t pt-4 flex justify-end">
          <ButtonSecondary className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-all">
            Подать заявку
          </ButtonSecondary>
        </footer>
      </Popup>
    </>
  );
};

export default Cradits;
