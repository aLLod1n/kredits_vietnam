import React from "react";
import Image from "next/image";
import ButtonSecondary from "../button/ButtonSecondary";
import Link from "next/link";

interface OrganizationInfo {
  phone?: string;
  address?: string;
  website?: string;
  license?: string;
  BIN?: string;
  director?: string;
}

interface EarlyRepayment {
  description?: string;
}

interface Conditions {
  age?: string;
  registration?: string[];
  purpose?: string[];
  categories?: string[];
}

interface Details {
  product?: string;
  amount?: string;
  term?: string;
  rate?: string;
  repayment?: string;
  GESV?: string;
  advantages?: string[];
  promotion?: string;
  organization_info?: OrganizationInfo;
  updated_at?: string;
  description?: string;
  payment_methods?: string[];
  repayment_methods?: string[];
  payment_types?: string[];
  conditions?: Conditions;
  documents?: string[];
  early_repayment?: EarlyRepayment;
}

interface Company {
  type: "microcredit" | "bank";
  slug: string;
  organization?: string;
  name: string;
  icon?: string;
  rating?: string;
  details?: Details;
}

interface CompanyProfileProps {
  company: Company;
}

const CompanyProfile: React.FC<CompanyProfileProps> = ({ company }) => {
  const { type, name, organization, icon, rating, details = {} } = company;

  const {
    product,
    amount,
    term,
    rate,
    repayment,
    GESV,
    advantages,
    promotion,
    organization_info,
    updated_at,
    description,
    payment_methods,
    repayment_methods,
    payment_types,
    conditions,
    documents,
    early_repayment,
  } = details;

  return (
    <>
      <div className="relative w-full mt-8 mb-6 sm:mt-14 sm:mb-14 px-4 sm:px-6 lg:px-16 mx-auto flex flex-col bg-blue-500 items-center justify-center">
        {/* Existing Section */}
        <section className="pt-10 relative z-10 max-w-screen-xl flex flex-col justify-center">
          <header className="flex align-center ">
            <div className="relative w-32 h-32 md:w-40 md:h-40 mr-0 md:mr-6 mb-4 md:mb-0 ">
              <Image
                src={icon || "/default-icon.png"}
                alt={`${name} Logo`}
                className="rounded-full"
                width={300}
                height={300}
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-between align-center">
              <h1 className="text-3xl text-white">{name}</h1>
              <div>
                <div className="Base-styled__ParameterBody mb-2">
                  <span className="font-bold text-white">Сумма</span>
                  <span
                    data-test="product-item-base-amount"
                    className="ml-2 text-white"
                  >
                    {amount || "N/A"}
                  </span>
                </div>
                <div className="Base-styled__ParameterBody mb-2">
                  <span className="font-bold text-white">Срок</span>
                  <span
                    data-test="product-item-base-period"
                    className="ml-2 text-white"
                  >
                    {term || "N/A"}
                  </span>
                </div>
                <div className="Base-styled__ParameterBody mb-2">
                  <span className="font-bold text-white">Ставка</span>
                  <span
                    data-test="product-item-base-rate"
                    className="ml-2 text-white"
                  >
                    {rate || "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </header>
          <div className="flex justify-center items-center height-fit-content">
            <div className="flex flex-col items-center justify-center p-6 text-center gap-[80px]">
              <h2 className="text-xl sm:text-3xl font-semibold text-gray-800 mb-4 text-white">
                Получите кредит в ФортеБанке в Казахстане.
              </h2>
              <ButtonSecondary>Подать заявку</ButtonSecondary>
            </div>
            <Image
              src={"/assets/Forcompany.svg"}
              alt={`logo`}
              className="rounded-full"
              width={500}
              height={500}
              loading="lazy"
            />
          </div>
        </section>
        <svg
          className="absolute bottom-0 left-0 w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 300"
        >
          <path
            fill="white"
            fill-opacity="1"
            d="M0,160L1440,288L1440,320L0,320Z"
          ></path>
        </svg>
      </div>
      {/* New Section for Additional Details */}
      <section className="relative max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-4 sm:px-6 lg:px-16 mx-auto flex flex-col ">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Дополнительная информация
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-700">
                Контактная информация
              </h3>
              <p className="text-gray-600">
                Телефон: {organization_info?.phone || "N/A"}
              </p>
              <p className="text-gray-600">
                Адрес: {organization_info?.address || "N/A"}
              </p>
              <p className="text-gray-600">
                Вебсайт: {organization_info?.website || "N/A"}
              </p>
              <p className="text-gray-600">
                Лицензия: {organization_info?.license || "N/A"}
              </p>
              <p className="text-gray-600">
                БИН: {organization_info?.BIN || "N/A"}
              </p>
              <p className="text-gray-600">
                Директор: {organization_info?.director || "N/A"}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-700">Условия</h3>
              <p className="text-gray-600">
                Возраст: {conditions?.age || "N/A"}
              </p>
              <p className="text-gray-600">
                Регистрация: {conditions?.registration?.join(", ") || "N/A"}
              </p>
              <p className="text-gray-600">
                Цель: {conditions?.purpose?.join(", ") || "N/A"}
              </p>
              <p className="text-gray-600">
                Категории: {conditions?.categories?.join(", ") || "N/A"}
              </p>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-lg font-bold text-gray-700">Преимущества</h3>
            <ul className="list-disc list-inside text-gray-600">
              {advantages?.map((advantage, index) => (
                <li key={index}>{advantage}</li>
              ))}
            </ul>
          </div>
          <div className="mt-4">
            <h3 className="text-lg font-bold text-gray-700">Описание</h3>
            <p className="text-gray-600">{description || "N/A"}</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CompanyProfile;
