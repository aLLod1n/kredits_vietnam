import React from "react";
import Image from "next/image";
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
  promotion?: string; // NeoCredit has "promotion"
  organization_info?: OrganizationInfo;
  updated_at?: string;
  // Bank-specific fields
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
    // Bank-specific fields
    description,
    payment_methods,
    repayment_methods,
    payment_types,
    conditions,
    documents,
    early_repayment,
  } = details;

  return (
    <div className="container mx-auto px-4 pt-20 pb-8 sm:pt-28 sm:pb-16">
      {/* Header Section */}
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800">
          {name}
        </h1>

        {organization && (
          <p className="mt-1 text-gray-600 text-sm sm:text-base">
            <strong>Организация:</strong> {organization}
          </p>
        )}

        {rating && rating.trim() !== "" && (
          <div className="flex justify-center items-center mt-2">
            <span className="text-yellow-500 text-lg md:text-xl">⭐</span>
            <span className="ml-2 text-gray-700">{rating}</span>
          </div>
        )}
      </header>

      {/* Main Card */}
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Top: Logo + Product */}
        <div className="flex flex-col md:flex-row items-center p-6 border-b border-gray-200">
          {/* Logo */}
          <div className="relative w-32 h-32 md:w-40 md:h-40 mr-0 md:mr-6 mb-4 md:mb-0">
            <Image
              src={icon || "/default-icon.png"}
              alt={`${name} Logo`}
              fill
              className="object-contain rounded-full"
              loading="lazy"
            />
          </div>

          {product && (
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center md:text-left">
              {product}
            </h2>
          )}
        </div>

        {/* Details Section */}
        <div className="p-6 space-y-6">
          {/* Common Details */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {amount && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-700">
                  Сумма займа
                </h3>
                <p className="text-gray-800">{amount}</p>
              </div>
            )}
            {term && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-700">Срок</h3>
                <p className="text-gray-800">{term}</p>
              </div>
            )}
            {rate && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-700">Ставка</h3>
                <p className="text-gray-800">{rate}</p>
              </div>
            )}
            {repayment && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-700">
                  Погашение
                </h3>
                <p className="text-gray-800">{repayment}</p>
              </div>
            )}
            {GESV && (
              <div className="bg-gray-100 p-4 rounded-lg">
                <h3 className="text-sm font-semibold text-gray-700">ГЭСВ</h3>
                <p className="text-gray-800">{GESV}</p>
              </div>
            )}
            {promotion && (
              <div className="bg-gray-100 p-4 rounded-lg sm:col-span-2 lg:col-span-3">
                <h3 className="text-sm font-semibold text-gray-700">
                  Акция / Промо
                </h3>
                <p className="text-gray-800">{promotion}</p>
              </div>
            )}
          </section>

          {/* Bank-Specific Details */}
          {type === "bank" && (
            <section className="space-y-6">
              {description && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Описание
                  </h3>
                  <p className="text-gray-800">{description}</p>
                </div>
              )}

              {payment_methods && payment_methods.length > 0 && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Методы оплаты
                  </h3>
                  <p className="text-gray-800">{payment_methods.join(", ")}</p>
                </div>
              )}

              {repayment_methods && repayment_methods.length > 0 && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Методы погашения
                  </h3>
                  <p className="text-gray-800">
                    {repayment_methods.join(", ")}
                  </p>
                </div>
              )}

              {payment_types && payment_types.length > 0 && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Типы платежей
                  </h3>
                  <p className="text-gray-800">{payment_types.join(", ")}</p>
                </div>
              )}

              {conditions && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Условия
                  </h3>
                  <p className="text-gray-800">
                    {Object.entries(conditions)
                      .map(([key, value]) =>
                        Array.isArray(value)
                          ? `${key}: ${value.join(", ")}`
                          : `${key}: ${value}`
                      )
                      .join("; ")}
                  </p>
                </div>
              )}

              {documents && documents.length > 0 && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Необходимые документы
                  </h3>
                  <p className="text-gray-800">{documents.join(", ")}</p>
                </div>
              )}

              {early_repayment && early_repayment.description && (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="text-sm font-semibold text-gray-700">
                    Досрочное погашение
                  </h3>
                  <p className="text-gray-800">{early_repayment.description}</p>
                </div>
              )}
            </section>
          )}

          {/* Advantages Section */}
          {advantages && advantages.length > 0 && (
            <section>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Преимущества
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {advantages.map((adv, idx) => (
                  <li key={idx}>{adv}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Organization Info Section */}
          {organization_info && (
            <section>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Контактная информация
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {organization_info.phone && (
                  <li>
                    <strong>Телефон:</strong> {organization_info.phone}
                  </li>
                )}
                {organization_info.address && (
                  <li>
                    <strong>Адрес:</strong> {organization_info.address}
                  </li>
                )}
                {organization_info.website && (
                  <li>
                    <strong>Сайт:</strong>{" "}
                    <Link
                      href={organization_info.website}
                      className="text-blue-600 hover:text-blue-800"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit Website"
                    >
                      {organization_info.website}
                    </Link>
                  </li>
                )}
                {organization_info.license && (
                  <li>
                    <strong>Лицензия:</strong> {organization_info.license}
                  </li>
                )}
                {organization_info.BIN && (
                  <li>
                    <strong>БИН:</strong> {organization_info.BIN}
                  </li>
                )}
                {organization_info.director && (
                  <li>
                    <strong>Директор:</strong> {organization_info.director}
                  </li>
                )}
              </ul>
            </section>
          )}

          {/* Updated At */}
          {updated_at && (
            <p className="text-sm text-gray-500 mt-4">
              Последнее обновление: {updated_at}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
