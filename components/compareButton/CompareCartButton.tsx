"use client";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { clearComparison } from "@/store/slices/comparisonSlice";

import Popup from "../popup/Popup";
import BankCard from "../card/Bankcard";

export default function CompareCartButton() {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const selectedBanks = useSelector(
    (state: RootState) => state.comparison.selectedBanks
  );
  const count = selectedBanks.length;

  const handleOpenModal = () => setIsOpen(true);
  const handleCloseModal = () => setIsOpen(false);

  const handleClear = () => {
    dispatch(clearComparison());
  };

  if (count === 0) return null;

  return (
    <>
      <div
        className="
    fixed bottom-8 right-8
    flex
    bg-blue-600 text-white 
    rounded-lg
    shadow-lg
    z-50
    overflow-hidden
    w-48 md:w-64
  "
      >
        <button
          onClick={handleOpenModal}
          className="
      flex-1
      bg-teal-500 hover:bg-teal-600
      text-white font-semibold
      py-3
      transition-colors duration-200
      focus:outline-none focus:ring-2 focus:ring-green-400
      flex items-center justify-center
      gap-2
    "
          title="Сравнить"
          aria-label="Сравнить выбранные банки"
        >
          <span>Сравнить</span>
          <span
            className="
        bg-red-500 text-white
        rounded-full w-5 h-5
        text-xs flex items-center justify-center
        font-bold
      "
            aria-label={`${count} выбранных банков`}
          >
            {count}
          </span>
        </button>

        <button
          onClick={handleClear}
          className="
      flex-1
      bg-gray-600 hover:bg-gray-700
      text-white font-semibold
      py-3
      transition-colors duration-200
      focus:outline-none focus:ring-2 focus:ring-gray-400
      flex items-center justify-center
      gap-2
    "
          title="Очистить"
          aria-label="Очистить выбранные банки"
        >
          <span>Очистить</span>
        </button>
      </div>

      <Popup onClose={handleCloseModal} isVisible={isOpen}>
        <h2 className="text-xl font-bold mb-4">Выбранные банки</h2>
        {selectedBanks.length === 0 ? (
          <p>Нет выбранных банков</p>
        ) : (
          <ul className="flex flex-wrap gap-5">
            {selectedBanks.map((bank) => (
              <li key={bank.name}>
                <BankCard
                  bank={bank}
                  setBank={() => {}}
                  togglePopup={() => {}}
                />
              </li>
            ))}
          </ul>
        )}
      </Popup>
    </>
  );
}
