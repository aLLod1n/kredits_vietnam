"use client";

import React, { useState, useEffect } from "react";

interface FilterProps {
  loanAmount: number | "";
  duration: number | "";
  timeUnit: string;
  onFilter: (filter: {
    loanAmount: number | "";
    duration: number | "";
    timeUnit: string;
  }) => void;
}

const Filter = ({ loanAmount, duration, timeUnit, onFilter }: FilterProps) => {
  const [localLoanAmount, setLocalLoanAmount] = useState<number | "">(
    loanAmount
  );
  const [localDuration, setLocalDuration] = useState<number | "">(duration);
  const [localTimeUnit, setLocalTimeUnit] = useState<string>(timeUnit);

  useEffect(() => {
    setLocalLoanAmount(loanAmount);
    setLocalDuration(duration);
    setLocalTimeUnit(timeUnit);
  }, [loanAmount, duration, timeUnit]);

  const handleApplyFilter = () => {
    onFilter({
      loanAmount: localLoanAmount,
      duration: localDuration,
      timeUnit: localTimeUnit,
    });
  };

  const handleResetFilter = () => {
    setLocalLoanAmount("");
    setLocalDuration("");
    setLocalTimeUnit("day");
    onFilter({
      loanAmount: "",
      duration: "",
      timeUnit: "day",
    });
  };

  return (
    <div className="p-4 sm:p-6 border border-gray-200 rounded-lg bg-white shadow-lg mb-8">
      <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
        Фильтр Поиска
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div className="flex flex-col">
          <label
            htmlFor="loanAmount"
            className="text-sm font-medium text-gray-700 mb-1"
          >
            Сумма займа:
          </label>
          <input
            id="loanAmount"
            type="number"
            min="0"
            value={localLoanAmount}
            onChange={(e) =>
              setLocalLoanAmount(
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            placeholder="Введите сумму"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="duration"
            className="text-sm font-medium text-gray-700 mb-1"
          >
            Срок:
          </label>
          <input
            id="duration"
            type="number"
            min="0"
            value={localDuration}
            onChange={(e) =>
              setLocalDuration(
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            placeholder="Введите срок"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          />
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="timeUnit"
            className="text-sm font-medium text-gray-700 mb-1"
          >
            Единица времени:
          </label>
          <select
            id="timeUnit"
            value={localTimeUnit}
            onChange={(e) => setLocalTimeUnit(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
          >
            <option value="day">День</option>
            <option value="month">Месяц</option>
            <option value="year">Год</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleApplyFilter}
          className="flex-1 bg-teal-500 hover:bg-teal-600 text-white font-semibold px-4 py-2 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-teal-400"
        >
          Применить
        </button>
        <button
          onClick={handleResetFilter}
          className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          Сбросить
        </button>
      </div>
    </div>
  );
};

export default Filter;
