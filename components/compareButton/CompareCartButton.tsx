"use client";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { clearComparison } from "@/store/slices/comparisonSlice";
import { addBank, removeBank } from "../../store/slices/comparisonSlice";
import Image from "next/image";

import Popup from "../popup/Popup";
interface Bank {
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
      address?: string;
      phone?: string;
      website?: string;
    };
    updated_at?: string;
  };
}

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

  const handleCheckboxChange = (bank: Bank) => {
    const isSelected = selectedBanks.some((b) => b.name === bank.name);
    if (isSelected) {
      if (bank.name) {
        dispatch(removeBank(bank.name));
      }
    } else {
      dispatch(addBank(bank));
    }
  };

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
        absolute
        top-0
        right-0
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
        <div className="mx-auto">
          <h2 className="text-lg sm:text-2xl font-bold mb-4 text-center">
            Выбранные банки
          </h2>

          {selectedBanks.length === 0 ? (
            <p className="text-center text-gray-600">Нет выбранных банков</p>
          ) : (
            <ul
              className="
              grid
              grid-cols-2     
              md:grid-cols-2     
              lg:grid-cols-3     
              gap-2
              sm:gap-4
            "
            >
              {selectedBanks.map((bank) => (
                <li key={bank.name}>
                  <div
                    className="
                bg-white
                border border-blue-500
                rounded-lg
                shadow-sm
                p-2         
                sm:p-4   
                flex flex-col
                h-full
                hover:shadow-md
                transition-shadow
                duration-300
                
              "
                  >
                    <div
                      className="flex items-center mb-2 sm:mb-4 
    border-b border-blue-500
                    "
                    >
                      {bank.icon && (
                        <div
                          className="
                     relative 
                     w-10 h-10 sm:w-12 sm:h-12 
                     rounded-full
                     overflow-hidden
                   "
                        >
                          <Image
                            src={bank.icon || "/default-icon.png"}
                            alt={`${bank.name} logo`}
                            width={48}
                            height={48}
                            style={{ objectFit: "cover" }}
                            loading="lazy"
                          />
                        </div>
                      )}
                      <h3
                        className="
    text-sm       
    sm:text-xl   
    font-semibold
    text-gray-900
    ml-2 sm:ml-3
  "
                      >
                        {bank.name}
                      </h3>
                    </div>

                    <div className="text-gray-700 flex-grow text-sm sm:text-base">
                      <p className="mb-1 sm:mb-2">
                        <span className="font-medium">Сумма:</span>{" "}
                        {bank.details?.amount || "N/A"}
                      </p>
                      <p className="mb-1 sm:mb-2">
                        <span className="font-medium">Срок:</span>{" "}
                        {bank.details?.term || "N/A"}
                      </p>
                      <p className="mb-1 sm:mb-2">
                        <span className="font-medium">Ставка:</span>{" "}
                        {bank.details?.rate || "N/A"}
                      </p>
                    </div>

                    <div
                      className="
    mt-auto
    pt-2 sm:pt-4
    flex
    items-center  /* Vertically center them */
    gap-2        /* Space between checkbox & button */
  "
                    >
                      <input
                        type="checkbox"
                        id={`checkbox-${bank.name}`}
                        checked={selectedBanks.some(
                          (b) => b.name === bank.name
                        )}
                        onChange={() => handleCheckboxChange(bank)}
                        className="
      form-checkbox
      w-5 h-5
      text-blue-600
      rounded
      border-gray-300
      focus:ring-blue-500
    "
                      />

                      <button
                        onClick={() => alert("Подать заявку clicked!")}
                        className="
      w-full
      bg-blue-600
      text-white
      p-1
      rounded-md
      font-semibold
      hover:bg-blue-700
      transition-colors
      duration-300
      focus:outline-none
      focus:ring-2
      focus:ring-blue-400
      text-sm sm:text-base
    "
                      >
                        Подать заявку
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Popup>
    </>
  );
}
