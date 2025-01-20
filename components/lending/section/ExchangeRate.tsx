"use client";

import { useState } from "react";
import Image from "next/image";

type Rates = { [key: string]: number };

interface ExchangeRateTableProps {
  rates: Rates;
  currencies: string[];
  error: string | null;
}

const flagMap: { [key: string]: string } = {
  USD: "https://flagcdn.com/us.svg",
  EUR: "https://flagcdn.com/eu.svg",
  GBP: "https://flagcdn.com/gb.svg",
  CNY: "https://flagcdn.com/cn.svg",
  JPY: "https://flagcdn.com/jp.svg",
  CHF: "https://flagcdn.com/ch.svg",
  RUB: "https://flagcdn.com/ru.svg",
  GEL: "https://flagcdn.com/ge.svg",
};

const ExchangeRateTable: React.FC<ExchangeRateTableProps> = ({
  rates,
  currencies,
  error,
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState<string>("USD");
  const [amount, setAmount] = useState<number>(1);

  const handleCurrencyChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSelectedCurrency(event.target.value);
  };

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(event.target.value));
  };

  const convertedAmount =
    rates[selectedCurrency] && !isNaN(amount)
      ? (amount / rates[selectedCurrency]).toFixed(2)
      : "N/A";

  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-4 sm:px-6 lg:px-16 mx-auto fade-up"
      id="exchange-rates"
    >
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-relaxed text-gray-800 mb-6 sm:mb-8">
        Курсы валют
      </h2>

      {error ? (
        <div className="text-red-600 text-center text-lg sm:text-xl font-semibold">
          {error}
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-8 sm:gap-10">
          {/* Left Side: Rates Table */}
          <div className="flex-1 overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-md border-collapse border border-gray-300">
              <thead>
                <tr className="bg-blue-500 text-white text-left">
                  <th className="py-3 px-4 sm:px-6 font-semibold text-sm sm:text-base tracking-wide border-b border-gray-200">
                    Валюта
                  </th>
                  <th className="py-3 px-4 sm:px-6 font-semibold text-sm sm:text-base tracking-wide border-b border-gray-200">
                    Курс (KZT)
                  </th>
                </tr>
              </thead>
              <tbody>
                {currencies.map((currency, index) => (
                  <tr
                    key={currency}
                    className={`${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    } hover:bg-blue-50 transition-all duration-300`}
                  >
                    <td className="py-3 px-4 sm:px-6 text-gray-800 font-medium border-b border-gray-200 flex items-center gap-2">
                      {flagMap[currency] && (
                        <Image
                          src={flagMap[currency]}
                          alt={`${currency} флаг`}
                          width={24}
                          height={24}
                          className="rounded-full"
                          loading="lazy"
                        />
                      )}
                      {currency}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-gray-800 font-medium border-b border-gray-200">
                      {rates[currency]
                        ? `${rates[currency].toFixed(2)} ₸`
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right Side: Comparison Block */}
          <div className="flex-1 bg-white p-6 sm:p-8 rounded-lg shadow-md">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
              Конвертер валют
            </h3>
            <div className="mb-4 sm:mb-6">
              <label
                className="block text-gray-700 font-semibold mb-2"
                htmlFor="amountKZT"
              >
                Сумма (в KZT):
              </label>
              <input
                id="amountKZT"
                type="number"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                value={amount}
                onChange={handleAmountChange}
                min="0"
                placeholder="Введите сумму в KZT"
              />
            </div>
            <div className="mb-4 sm:mb-6">
              <label
                className="block text-gray-700 font-semibold mb-2"
                htmlFor="currency"
              >
                Выберите валюту:
              </label>
              <select
                id="currency"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                value={selectedCurrency}
                onChange={handleCurrencyChange}
              >
                {currencies.map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-lg sm:text-xl font-semibold text-gray-800">
              <p>
                <span className="font-bold text-blue-500">{amount} KZT</span>{" "}
                равны{" "}
                <span className="font-bold text-green-600">
                  {convertedAmount} {selectedCurrency}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExchangeRateTable;
