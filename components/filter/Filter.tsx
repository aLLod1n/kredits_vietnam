"use client";

import React, { useState } from "react";

const Filter = () => {
  const [loanAmount, setLoanAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [timeUnit, setTimeUnit] = useState("day");

  const handleFilter = () => {
    console.log("Loan Amount:", loanAmount);
    console.log("Duration:", duration);
    console.log("Time Unit:", timeUnit);
  };

  return (
    <div className="p-4 border border-gray-300 rounded-lg w-full bg-white shadow-md mb-6">
      <div className="flex flex-col md:flex-row items-center gap-4">
        {/* Loan Amount Input */}
        <div className="flex flex-col w-full md:w-1/4">
          <label
            htmlFor="loanAmount"
            className="text-sm font-medium text-gray-700 mb-1"
          >
            Сумма займа:
          </label>
          <input
            id="loanAmount"
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            placeholder="Введите сумму"
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 no-arrows"
          />
        </div>

        {/* Duration Input */}
        <div className="flex flex-col w-full md:w-1/4">
          <label
            htmlFor="duration"
            className="text-sm font-medium text-gray-700 mb-1"
          >
            Срок:
          </label>
          <input
            id="duration"
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Введите срок"
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 no-arrows"
          />
        </div>

        {/* Time Unit Select */}
        <div className="flex flex-col w-full md:w-1/4">
          <label
            htmlFor="timeUnit"
            className="text-sm font-medium text-gray-700 mb-1"
          >
            Единица времени:
          </label>
          <select
            id="timeUnit"
            value={timeUnit}
            onChange={(e) => setTimeUnit(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="day">День</option>
            <option value="month">Месяц</option>
            <option value="year">Год</option>
          </select>
        </div>

        {/* Apply Button */}
        <div className="flex w-full md:w-1/4 items-center justify-end">
          <button
            onClick={handleFilter}
            className="bg-blue-500 text-white px-6 py-2 rounded shadow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Применить
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filter;
