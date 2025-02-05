import React from "react";
import Image from "next/image";
import ButtonSecondary from "../button/ButtonSecondary";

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
      <div className="relative w-full mt-[70px] mb-6 sm:mt-14 sm:mb-14 px-4 sm:px-6 lg:px-16 mx-auto flex flex-col items-center justify-center bg-blue-500 from-blue-500">
        <section className="pt-16 px-16 relative z-10 max-w-screen-xl w-full flex flex-col justify-center">
          <header className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left">
            <div className="relative w-32 h-32 md:w-40 md:h-40 mr-0 md:mr-6 mb-4 md:mb-0">
              <Image
                src={icon || "/default-icon.png"}
                alt={`${name} Logo`}
                className="rounded-full"
                width={160}
                height={160}
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-between">
              <h1 className="text-3xl text-white font-bold mb-4">{name}</h1>
              <div className="space-y-2">
                <div className="flex items-center">
                  <span className="font-bold text-white">Сумма:</span>
                  <span className="ml-2 text-white">{amount || "N/A"}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-bold text-white">Срок:</span>
                  <span className="ml-2 text-white">{term || "N/A"}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-bold text-white">Ставка:</span>
                  <span className="ml-2 text-white">{rate || "N/A"}</span>
                </div>
              </div>
            </div>
          </header>
          <div className="flex flex-col md:flex-row items-center justify-between pb-12">
            <div className="flex flex-col items-center md:items-start text-center md:text-left p-6">
              <h2 className="text-xl sm:text-3xl font-semibold text-white mb-4">
                Получите кредит в {name} в Казахстане.
              </h2>
              <ButtonSecondary>Подать заявку</ButtonSecondary>
            </div>
            <div className="hidden md:block">
              <Image
                src="/assets/Forcompany.svg"
                alt="Company Illustration"
                width={500}
                height={500}
                loading="lazy"
              />
            </div>
          </div>
        </section>
        <svg
          className="absolute bottom-0 left-0 w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 300"
        >
          <path
            fill="white"
            fillOpacity="1"
            d="M0,160L1440,288L1440,320L0,320Z"
          ></path>
        </svg>
      </div>

      {/* Additional Details Section */}
      <section className="relative max-w-screen-xl mb-6 sm:mt-6 sm:mb-14 px-4 sm:px-6 lg:px-16 mx-auto flex flex-col">
        <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Дополнительная информация
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-bold text-gray-700 mb-4">
                Контактная информация
              </h3>
              <div className="space-y-2">
                <p className="text-gray-600">
                  <span className="font-bold">Телефон:</span>{" "}
                  {organization_info?.phone || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">Адрес:</span>{" "}
                  {organization_info?.address || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">Вебсайт:</span>{" "}
                  {organization_info?.website || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">Лицензия:</span>{" "}
                  {organization_info?.license || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">БИН:</span>{" "}
                  {organization_info?.BIN || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">Директор:</span>{" "}
                  {organization_info?.director || "N/A"}
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-700 mb-4">Условия</h3>
              <div className="space-y-2">
                <p className="text-gray-600">
                  <span className="font-bold">Возраст:</span>{" "}
                  {conditions?.age || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">Регистрация:</span>{" "}
                  {conditions?.registration?.join(", ") || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">Цель:</span>{" "}
                  {conditions?.purpose?.join(", ") || "N/A"}
                </p>
                <p className="text-gray-600">
                  <span className="font-bold">Категории:</span>{" "}
                  {conditions?.categories?.join(", ") || "N/A"}
                </p>
              </div>
            </div>
          </div>
          {advantages && advantages.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4">
                Преимущества
              </h3>
              <ul className="list-disc list-inside text-gray-600">
                {advantages.map((advantage, index) => (
                  <li key={index}>{advantage}</li>
                ))}
              </ul>
            </div>
          )}
          {description && (
            <div className="mt-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4">Описание</h3>
              <p className="text-gray-600">{description}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CompanyProfile;
