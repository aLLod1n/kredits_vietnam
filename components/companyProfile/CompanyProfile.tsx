// components/companyProfile/CompanyProfile.js
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface Company {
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
      phone?: string;
      address?: string;
      website?: string;
      license?: string;
      BIN?: string;
    };
    updated_at?: string;
    full_description?: string;
    advantages_detailed?: string[];
    loan_conditions?: {
      first_loan?: {
        sum?: string;
        term?: string;
        rate?: string;
        extension?: string;
      };
      repeat_loan?: {
        sum?: string;
        term?: string;
        rate?: string;
        extension?: string;
      };
    };
    requirements?: {
      age?: string;
      citizenship?: string;
      income?: string;
    };
    loan_process?: {
      step1?: string;
      step2?: string;
      step3?: string;
      step4?: string;
      step5?: string;
    };
    repayment_process?: {
      step1?: string;
      step2?: string;
      step3?: string;
      step4?: string;
    };
    summary?: string;
  };
}

interface CompanyProfileProps {
  company: Company;
}

const CompanyProfile: React.FC<CompanyProfileProps> = ({ company }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          {company.name}
        </h1>
        <div className="flex justify-center items-center mt-2">
          <span className="text-yellow-500 text-lg md:text-xl">⭐</span>
          <span className="ml-2 text-gray-700">{company.rating}</span>
        </div>
      </header>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="flex flex-col md:flex-row items-center p-6 border-b">
          <div className="relative w-32 h-32 md:w-40 md:h-40 mr-6">
            <Image
              src={company.icon || "/default-icon.png"}
              alt={`${company.name} Logo`}
              layout="fill"
              objectFit="contain"
              className="rounded-full"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-semibold text-gray-800">
              {company.details?.product}
            </h2>
            <p className="mt-2 text-gray-600">{company.details?.description}</p>
          </div>
        </div>

        <div className="p-6">
          {company.details?.full_description && (
            <section className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Информация о {company.name}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {company.details.full_description}
              </p>
            </section>
          )}

          {company.details?.advantages_detailed &&
            company.details.advantages_detailed.length > 0 && (
              <section className="mb-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  Чем {company.name} лучше других МФО
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {company.details.advantages_detailed.map(
                    (advantage, index) => (
                      <li key={index}>{advantage}</li>
                    )
                  )}
                </ul>
              </section>
            )}

          {company.details?.loan_conditions && (
            <section className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Общие условия получания займа в {company.name}
              </h3>

              {company.details.loan_conditions.first_loan && (
                <div className="mb-6">
                  <h4 className="text-xl font-semibold text-gray-700 mb-2">
                    Условия первого займа
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    <li>
                      <strong>Сумма займа:</strong>{" "}
                      {company.details.loan_conditions.first_loan.sum}
                    </li>
                    <li>
                      <strong>Срок займа:</strong>{" "}
                      {company.details.loan_conditions.first_loan.term}
                    </li>
                    <li>
                      <strong>Процентная ставка:</strong>{" "}
                      {company.details.loan_conditions.first_loan.rate}
                    </li>
                    <li>
                      <strong>Возможность продления:</strong>{" "}
                      {company.details.loan_conditions.first_loan.extension}
                    </li>
                  </ul>
                </div>
              )}

              {company.details.loan_conditions.repeat_loan && (
                <div>
                  <h4 className="text-xl font-semibold text-gray-700 mb-2">
                    Условия повторного займа
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    <li>
                      <strong>Сумма займа:</strong>{" "}
                      {company.details.loan_conditions.repeat_loan.sum}
                    </li>
                    <li>
                      <strong>Срок займа:</strong>{" "}
                      {company.details.loan_conditions.repeat_loan.term}
                    </li>
                    <li>
                      <strong>Процентная ставка:</strong>{" "}
                      {company.details.loan_conditions.repeat_loan.rate}
                    </li>
                    <li>
                      <strong>Возможность продления:</strong>{" "}
                      {company.details.loan_conditions.repeat_loan.extension}
                    </li>
                  </ul>
                </div>
              )}
            </section>
          )}

          {company.details?.requirements && (
            <section className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Требования к заемщику в {company.name}
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>
                  <strong>Возраст:</strong> {company.details.requirements.age}
                </li>
                <li>
                  <strong>Гражданство:</strong>{" "}
                  {company.details.requirements.citizenship}
                </li>
                <li>
                  <strong>Регулярный доход:</strong>{" "}
                  {company.details.requirements.income}
                </li>
              </ul>
            </section>
          )}

          {company.details?.loan_process && (
            <section className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Как оформить займ в {company.name}
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                {Object.entries(company.details.loan_process).map(
                  ([key, step], index) => (
                    <li key={index}>{step}</li>
                  )
                )}
              </ol>
            </section>
          )}

          {company.details?.repayment_process && (
            <section className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Как погасить займ в {company.name}
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                {Object.entries(company.details.repayment_process).map(
                  ([key, step], index) => (
                    <li key={index}>{step}</li>
                  )
                )}
              </ol>
            </section>
          )}

          {company.details?.summary && (
            <section className="mb-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Резюме
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {company.details.summary}
              </p>
            </section>
          )}
        </div>

        <div className="mt-8 text-center pb-6 bg-gray-100">
          <Link href="/">
            <p className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition duration-300">
              Вернуться к профилям
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
