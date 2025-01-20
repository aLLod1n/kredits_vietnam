"use client";
import React, { useState, useEffect } from "react";
import { FC } from "react";

type CalculatorProps = {};

const Calculator: FC<CalculatorProps> = () => {
  const [activeTab, setActiveTab] = useState<"microcredits" | "credits">(
    "microcredits"
  );

  const [microAmount, setMicroAmount] = useState<string>("100000");
  const [microDuration, setMicroDuration] = useState<string>("30");
  const [microDailyRate, setMicroDailyRate] = useState<string>("0.5");
  const [microPayment, setMicroPayment] = useState<number>(0);
  const [microOverpayment, setMicroOverpayment] = useState<number>(0);

  const [creditAmount, setCreditAmount] = useState<string>("100000");
  const [creditDuration, setCreditDuration] = useState<string>("30");
  const [creditYearlyRate, setCreditYearlyRate] = useState<string>("0.5");
  const [creditPayment, setCreditPayment] = useState<number>(0);
  const [creditOverpayment, setCreditOverpayment] = useState<number>(0);

  const [isVisible, setIsVisible] = useState(false);

  const toNumber = (value: string) => (value === "" ? 0 : parseFloat(value));

  useEffect(() => {
    const amount = toNumber(microAmount);
    const duration = toNumber(microDuration);
    const dailyRate = toNumber(microDailyRate);

    if (amount && duration && dailyRate) {
      const totalOverpayment = amount * (dailyRate / 100) * duration;
      const totalPayment = amount + totalOverpayment;
      setMicroOverpayment(Number(totalOverpayment.toFixed(2)));
      setMicroPayment(Number(totalPayment.toFixed(2)));
    }
  }, [microAmount, microDuration, microDailyRate]);

  useEffect(() => {
    const amount = toNumber(creditAmount);
    const duration = toNumber(creditDuration);
    const yearlyRate = toNumber(creditYearlyRate);

    if (amount && duration && yearlyRate) {
      const monthlyRate = yearlyRate / 12 / 100;
      const totalOverpayment = amount * monthlyRate * duration;
      const totalPayment = amount + totalOverpayment;
      setCreditOverpayment(Number(totalOverpayment.toFixed(2)));
      setCreditPayment(Number(totalPayment.toFixed(2)));
    }
  }, [creditAmount, creditDuration, creditYearlyRate]);

  return (
    <div
      className={`
      fixed 
      top-1/4 
      right-0
      z-10 
      transition-transform 
      duration-300 
      ${isVisible ? "translate-x-0" : "translate-x-full"} 
      max-w-xs 
      w-full 
      shadow-lg 
      rounded-lg 
      p-6 
      bg-blue-500
    `}
    >
      <div className="flex border-b border-gray-300 mb-4 gap-5">
        <button
          onClick={() => setActiveTab("microcredits")}
          className={`text-sm font-semibold px-2 py-1 transition ${
            activeTab === "microcredits"
              ? "border-b-2 border-orange-500 text-orange-500"
              : "text-gray-500 hover:text-orange-500"
          }`}
        >
          Микрокредиты
        </button>
        <button
          onClick={() => setActiveTab("credits")}
          className={`text-sm font-semibold px-2 py-1 transition ${
            activeTab === "credits"
              ? "border-b-2 border-orange-500 text-orange-500"
              : "text-gray-500 hover:text-orange-500"
          }`}
        >
          Кредиты
        </button>
      </div>

      {/* Microcredits Tab */}
      {activeTab === "microcredits" && (
        <div className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium text-white mb-1"
              htmlFor="microAmount"
            >
              Сумма займа (KZT)
            </label>
            <input
              id="microAmount"
              type="text"
              value={microAmount}
              onChange={(e) =>
                setMicroAmount(e.target.value.replace(/^0+(?!$)/, ""))
              }
              className="w-full p-3 border rounded-lg text-gray-800 focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-white mb-1"
              htmlFor="microDuration"
            >
              Срок в днях (дн.)
            </label>
            <input
              id="microDuration"
              type="text"
              value={microDuration}
              onChange={(e) =>
                setMicroDuration(e.target.value.replace(/^0+(?!$)/, ""))
              }
              className="w-full p-3 border rounded-lg text-gray-800 focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-white mb-1"
              htmlFor="microDailyRate"
            >
              Ставка в день, %
            </label>
            <input
              id="microDailyRate"
              type="text"
              value={microDailyRate}
              onChange={(e) =>
                setMicroDailyRate(e.target.value.replace(/^0+(?!$)/, ""))
              }
              className="w-full p-3 border rounded-lg text-gray-800 focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="bg-green-100 p-4 rounded-lg shadow-inner">
            <p className="text-sm font-medium text-green-800">
              Платёж:{" "}
              <span className="text-lg font-semibold">
                {microPayment.toLocaleString()} ₸
              </span>
            </p>
            <p className="text-sm font-medium text-green-800">
              Переплата:{" "}
              <span className="text-lg font-semibold">
                {microOverpayment.toLocaleString()} ₸
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Credits Tab */}
      {activeTab === "credits" && (
        <div className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium text-white mb-1"
              htmlFor="amount"
            >
              Сумма кредита (KZT)
            </label>
            <input
              id="amount"
              type="text"
              value={creditAmount}
              onChange={(e) =>
                setCreditAmount(e.target.value.replace(/^0+(?!$)/, ""))
              }
              className="w-full p-3 border rounded-lg text-gray-800 focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-white mb-1"
              htmlFor="duration"
            >
              Срок в месяцах (мес.)
            </label>
            <input
              id="duration"
              type="text"
              value={creditDuration}
              onChange={(e) =>
                setCreditDuration(e.target.value.replace(/^0+(?!$)/, ""))
              }
              className="w-full p-3 border rounded-lg text-gray-800 focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-white mb-1"
              htmlFor="amountYear"
            >
              Ставка в год, %
            </label>
            <input
              id="amountYear"
              type="text"
              value={creditYearlyRate}
              onChange={(e) =>
                setCreditYearlyRate(e.target.value.replace(/^0+(?!$)/, ""))
              }
              className="w-full p-3 border rounded-lg text-gray-800 focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div className="bg-green-100 p-4 rounded-lg shadow-inner">
            <p className="text-sm font-medium text-green-800">
              Платёж:{" "}
              <span className="text-lg font-semibold">
                {creditPayment.toLocaleString()} ₸
              </span>
            </p>
            <p className="text-sm font-medium text-green-800">
              Переплата:{" "}
              <span className="text-lg font-semibold">
                {creditOverpayment.toLocaleString()} ₸
              </span>
            </p>
          </div>
        </div>
      )}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-orange-500 text-white px-4 py-2 rounded-lg shadow-md transition-transform duration-300  absolute left-[-90px] top-1/2 transform -translate-y-1/2 rotate-90"
      >
        Калькулятор
      </button>
    </div>
  );
};

export default Calculator;
