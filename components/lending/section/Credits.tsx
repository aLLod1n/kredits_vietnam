"use client";

import { useState, useEffect } from "react";
import BankCard from "../../card/Bankcard";
import ButtonPrimary from "../../button/ButtonPrimary";
import Link from "next/link";
import ButtonSecondary from "../../button/ButtonSecondary";
import Filter from "@/components/filter/Filter";
import Popup from "@/components/popup/Popup";
import Image from "next/image";
import { Entry } from "@/types/Entry";
import { useFade } from "@/hooks/useFade";
import { usePathname } from "next/navigation";

interface CraditsProps {
  banks: Entry[]; // Use Entry type instead of Bank
  title: string;
  text?: string;
  button: string;
  filter: boolean;
  moreButton: boolean;
}

// Helper functions to parse amount and term
const parseAmount = (
  amountStr: string
): { min: number; max: number } | null => {
  const cleanStr = amountStr.replace(/[^\d–\-]/g, "");

  if (cleanStr.includes("–")) {
    const parts = cleanStr.split("–");
    const min = parseInt(parts[0].replace(/\s/g, ""), 10);
    const max = parseInt(parts[1].replace(/\s/g, ""), 10);
    return { min, max };
  } else if (cleanStr.startsWith("от")) {
    // "от 20000"
    const min = parseInt(cleanStr.replace("от", "").replace(/\s/g, ""), 10);
    return { min, max: Infinity };
  } else if (cleanStr.startsWith("до")) {
    // "до 30000"
    const max = parseInt(cleanStr.replace("до", "").replace(/\s/g, ""), 10);
    return { min: 0, max };
  } else {
    return null;
  }
};

const parseTerm = (termStr: string): { min: number; max: number } | null => {
  // Handle 'до' (up to)
  const matchUpTo = termStr.match(/до\s*(\d+)\s*дн\./);
  if (matchUpTo) {
    const max = parseInt(matchUpTo[1], 10);
    return { min: 0, max };
  }

  // Handle 'от' (from)
  const matchFrom = termStr.match(/от\s*(\d+)\s*дн\./);
  if (matchFrom) {
    const min = parseInt(matchFrom[1], 10);
    return { min, max: Infinity };
  }

  // Handle range
  const matchRange = termStr.match(/(\d+)\s*–\s*(\d+)\s*дн\./);
  if (matchRange) {
    const min = parseInt(matchRange[1], 10);
    const max = parseInt(matchRange[2], 10);
    return { min, max };
  }

  return null;
};

const Cradits = ({
  banks,
  title,
  text,
  button,
  filter,
  moreButton,
}: CraditsProps) => {
  const [showPopup, setShowPopup] = useState(false);
  const [selectedBank, setSelectedBank] = useState<Entry | null>(null); // Use Entry type
  const [itemsToShow, setItemsToShow] = useState(12);
  const pathname = usePathname();
  useFade({ direction: "up", options: [".fade-up"] });

  // Filter state
  const [loanAmount, setLoanAmount] = useState<number | "">("");
  const [duration, setDuration] = useState<number | "">("");
  const [timeUnit, setTimeUnit] = useState<string>("day");

  // Filtered banks
  const [filteredBanks, setFilteredBanks] = useState<Entry[]>(banks);

  // Effect to filter banks based on loanAmount and duration
  useEffect(() => {
    let filtered = banks;

    // Calculate user duration in days
    let userDurationInDays = 0;
    if (duration !== "") {
      userDurationInDays = duration;
      if (timeUnit === "month") userDurationInDays *= 30;
      if (timeUnit === "year") userDurationInDays *= 365;
    }

    // Filter by loan amount
    if (loanAmount !== "") {
      filtered = filtered.filter((bank) => {
        if (!bank.details?.amount) return false;
        const parsedAmount = parseAmount(bank.details.amount);
        if (!parsedAmount) return false;
        return parsedAmount.max >= loanAmount;
      });
    }

    // Filter by duration
    if (duration !== "") {
      filtered = filtered.filter((bank) => {
        if (!bank.details?.term) return false;
        const parsedTerm = parseTerm(bank.details.term);
        if (!parsedTerm) return false;
        return (
          parsedTerm.min <= userDurationInDays &&
          parsedTerm.max >= userDurationInDays
        );
      });
    }

    setFilteredBanks(filtered);
  }, [loanAmount, duration, timeUnit, banks]);

  // Handler to update filter criteria from Filter component
  const handleFilter = ({
    loanAmount,
    duration,
    timeUnit,
  }: {
    loanAmount: number | "";
    duration: number | "";
    timeUnit: string;
  }) => {
    setLoanAmount(loanAmount);
    setDuration(duration);
    setTimeUnit(timeUnit);
  };

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const handleShowMore = () => {
    setItemsToShow((prev) => prev + 12);
  };

  return (
    <>
      <div
        className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-4 sm:px-6 lg:px-16 mx-auto flex flex-col fade-up"
        id="banks"
      >
        {title && (
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-relaxed text-gray-800 mb-6 sm:mb-8">
            {title}
          </h2>
        )}
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-6 pb-2">
          {text}
        </p>
        {filter && (
          <Filter
            loanAmount={loanAmount}
            duration={duration}
            timeUnit={timeUnit}
            onFilter={handleFilter}
          />
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {filteredBanks.length > 0 ? (
            filteredBanks
              .slice(0, itemsToShow)
              .map((bank, index) => (
                <BankCard
                  key={`${index} + ${bank.slug}`}
                  bank={bank}
                  setBank={setSelectedBank}
                  togglePopup={togglePopup}
                />
              ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              Нет банков, соответствующих вашим критериям.
            </p>
          )}
        </div>
        {moreButton &&
          (pathname === "/zaimy-online" ? (
            <div className="flex justify-center">
              <ButtonPrimary
                className="w-full bg-white text-black border border-blue-500"
                onClick={handleShowMore}
              >
                {button}
              </ButtonPrimary>
            </div>
          ) : (
            <Link
              href="/zaimy-online"
              className="flex justify-center"
              aria-label="More Banks"
            >
              <ButtonPrimary className="w-full bg-white text-black border border-blue-500">
                {button}
              </ButtonPrimary>
            </Link>
          ))}
      </div>
      {selectedBank && (
        <Popup isVisible={showPopup} onClose={togglePopup}>
          {selectedBank.type === "microcredit" ? (
            <>
              <header className="border-b pb-4 flex items-center gap-2">
                <div className="w-16 h-16 bg-gray-100 flex items-center justify-center rounded-full">
                  <Image
                    src={selectedBank.icon || "/default-icon.png"}
                    alt={selectedBank.name}
                    width={48}
                    height={48}
                    style={{ objectFit: "contain" }}
                    loading="lazy"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedBank.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {selectedBank.details?.product}
                  </p>
                </div>
              </header>

              <div className="mt-2">
                <details className="border rounded-lg mb-2" open>
                  <summary className="p-2 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                    Условия
                  </summary>
                  <div className="p-2 space-y-2">
                    <p>
                      <strong>Сумма:</strong>{" "}
                      {selectedBank.details?.amount || "N/A"}
                    </p>
                    <p>
                      <strong>Срок:</strong>{" "}
                      {selectedBank.details?.term || "N/A"}
                    </p>
                    <p>
                      <strong>Ставка:</strong>{" "}
                      {selectedBank.details?.rate || "N/A"}
                    </p>
                    <p>
                      <strong>ГЭСВ:</strong>{" "}
                      {selectedBank.details?.GESV || "N/A"}
                    </p>
                  </div>
                </details>

                <details className="border rounded-lg mb-2" open>
                  <summary className="p-2 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                    Об организации
                  </summary>
                  <div className="p-2 space-y-2">
                    <p>
                      <strong>Адрес:</strong>{" "}
                      {selectedBank.details?.organization_info?.address ||
                        "N/A"}
                    </p>
                    <p>
                      <strong>Телефон:</strong>{" "}
                      {selectedBank.details?.organization_info?.phone || "N/A"}
                    </p>
                    <p>
                      <strong>Веб-сайт:</strong>{" "}
                      <a
                        href={
                          selectedBank.details?.organization_info?.website ||
                          "#"
                        }
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        {selectedBank.details?.organization_info?.website ||
                          "N/A"}
                      </a>
                    </p>
                  </div>
                </details>

                {selectedBank.details?.advantages &&
                  selectedBank.details.advantages.length > 0 && (
                    <details className="border rounded-lg mb-2" open>
                      <summary className="p-2 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                        Преимущества
                      </summary>
                      <div className="p-2 space-y-2">
                        <ul className="list-disc pl-6 text-gray-700">
                          {selectedBank.details.advantages.map(
                            (adv: string, idx: number) => (
                              <li key={idx}>{adv}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </details>
                  )}
              </div>
              <footer className="border-t pt-2 flex justify-end">
                <ButtonSecondary
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-all"
                  onClick={handleShowMore}
                >
                  Подать заявку
                </ButtonSecondary>
              </footer>
            </>
          ) : selectedBank.type === "bank" ? (
            // New structure for selectedBank
            <>
              <header className="border-b pb-4 flex items-center gap-2">
                <div className="w-16 h-16 bg-gray-100 flex items-center justify-center rounded-full">
                  <Image
                    src={selectedBank.icon || "/default-icon.png"}
                    alt={selectedBank.name}
                    width={48}
                    height={48}
                    style={{ objectFit: "contain" }}
                    loading="lazy"
                  />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedBank.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {selectedBank.details?.product}
                  </p>
                </div>
              </header>

              <div className="mt-2">
                <details className="border rounded-lg mb-2" open>
                  <summary className="p-2 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                    Условия
                  </summary>
                  <div className="p-2 space-y-2">
                    <p>
                      <strong>Сумма:</strong>{" "}
                      {selectedBank.details?.amount || "N/A"}
                    </p>
                    <p>
                      <strong>Срок:</strong>{" "}
                      {selectedBank.details?.term || "N/A"}
                    </p>
                    <p>
                      <strong>Ставка:</strong>{" "}
                      {selectedBank.details?.rate || "N/A"}
                    </p>
                    <p>
                      <strong>ГЭСВ:</strong>{" "}
                      {selectedBank.details?.GESV || "N/A"}
                    </p>
                  </div>
                </details>

                <details className="border rounded-lg mb-2" open>
                  <summary className="p-2 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                    Об организации
                  </summary>
                  <div className="p-2 space-y-2">
                    <p>
                      <strong>Адрес:</strong>{" "}
                      {selectedBank.details?.organization_info?.address ||
                        "N/A"}
                    </p>
                    <p>
                      <strong>Телефон:</strong>{" "}
                      {selectedBank.details?.organization_info?.phone || "N/A"}
                    </p>
                    <p>
                      <strong>Веб-сайт:</strong>{" "}
                      <a
                        href={
                          selectedBank.details?.organization_info?.website ||
                          "#"
                        }
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-blue-600 underline hover:text-blue-800"
                      >
                        {selectedBank.details?.organization_info?.website ||
                          "N/A"}
                      </a>
                    </p>
                  </div>
                </details>

                {/* Additional selectedBank-Specific Details */}
                <details className="border rounded-lg mb-2" open>
                  <summary className="p-2 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                    Дополнительные условия
                  </summary>
                  <div className="p-2 space-y-2">
                    <p>
                      <strong>Описание:</strong>{" "}
                      {selectedBank.details?.description || "N/A"}
                    </p>
                    <p>
                      <strong>Методы оплаты:</strong>{" "}
                      {selectedBank.details?.payment_methods
                        ? selectedBank.details.payment_methods.join(", ")
                        : "N/A"}
                    </p>
                    <p>
                      <strong>Методы погашения:</strong>{" "}
                      {selectedBank.details?.repayment_methods
                        ? selectedBank.details.repayment_methods.join(", ")
                        : "N/A"}
                    </p>
                    <p>
                      <strong>Типы платежей:</strong>{" "}
                      {selectedBank.details?.payment_types
                        ? selectedBank.details.payment_types.join(", ")
                        : "N/A"}
                    </p>
                    <p>
                      <strong>Условия:</strong>{" "}
                      {selectedBank.details?.conditions
                        ? Object.entries(selectedBank.details.conditions)
                            .map(
                              ([key, value]) =>
                                `${key}: ${
                                  Array.isArray(value)
                                    ? value.join(", ")
                                    : value
                                }`
                            )
                            .join("; ")
                        : "N/A"}
                    </p>
                    <p>
                      <strong>Необходимые документы:</strong>{" "}
                      {selectedBank.details?.documents
                        ? selectedBank.details.documents.join(", ")
                        : "N/A"}
                    </p>
                    <p>
                      <strong>Досрочное погашение:</strong>{" "}
                      {selectedBank.details?.early_repayment?.description ||
                        "N/A"}
                    </p>
                  </div>
                </details>

                {selectedBank.details?.advantages &&
                  selectedBank.details.advantages.length > 0 && (
                    <details className="border rounded-lg mb-2" open>
                      <summary className="p-2 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                        Преимущества
                      </summary>
                      <div className="p-2 space-y-2">
                        <ul className="list-disc pl-6 text-gray-700">
                          {selectedBank.details.advantages.map(
                            (adv: string, idx: number) => (
                              <li key={idx}>{adv}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </details>
                  )}
              </div>
              <footer className="border-t pt-4 flex justify-end">
                <ButtonSecondary className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-all">
                  Подать заявку
                </ButtonSecondary>
              </footer>
            </>
          ) : null}
        </Popup>
      )}
    </>
  );
};

export default Cradits;
