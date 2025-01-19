import { useState } from "react";
import Slider from "react-slick";
import Link from "next/link";
import BankCard from "../../card/Bankcard";
import Image from "next/image";
import microCompanies from "../../../data/microCompanies.json";
import ButtonSecondary from "../../button/ButtonSecondary";
import Popup from "../../popup/Popup";
import { Entry } from "@/types/Entry"; 
import { normalizeEntries } from "@/utils/normalizeData"; 

const BestOffers = () => {
  const settings = {
    dots: true,
    customPaging: function (i: any) {
      return (
        <Link href="#" aria-label={`Go to slide ${i + 1}`}>
          <span className="mx-2 rounded-full h-4 w-4 block cursor-pointer transition-all"></span>
        </Link>
      );
    },
    dotsClass: "slick-dots w-max absolute -bottom-8",
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1600,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 1300,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 870,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
    ],
  };

  const normalizedEntries: Entry[] = normalizeEntries(microCompanies);

  const highRatingOffers = normalizedEntries.filter(
    (offer) => parseFloat(offer.rating || "0") >= 4.5
  );

  const [sliderRef, setSliderRef] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [bank, setBank] = useState<Entry | null>(null);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  return (
    <>
      <div className="fade-up overflow-hidden">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Предложения месяца
        </h2>
        <Slider
          {...settings}
          arrows={false}
          ref={setSliderRef}
          className="flex items-stretch justify-items-stretch"
        >
          {highRatingOffers.map((offer) => (
            <div
              className="px-3 flex items-stretch justify-center"
              key={offer.id} // Use 'id' as key
              style={{ maxWidth: "320px", margin: "0 auto" }}
            >
              <BankCard
                bank={offer}
                setBank={setBank}
                togglePopup={togglePopup}
              />
            </div>
          ))}
        </Slider>
        <div className="flex w-full items-center justify-end mt-10">
          <div className="flex flex-none justify-between w-auto">
            <div
              className="mx-4 flex items-center justify-center h-14 w-14 rounded-full bg-white border-orange-500 border hover:bg-orange-500 hover:text-white-500 transition-all text-orange-500 cursor-pointer"
              onClick={() => sliderRef?.slickPrev()}
            >
              <Image
                alt="arrow-back"
                src="/assets/Icon/eva_arrow-back-fill.svg"
                className="h-6 w-6"
                height={24}
                width={24}
                loading="lazy"
              />
            </div>
            <div
              className="flex items-center justify-center h-14 w-14 rounded-full bg-white border-orange-500 border hover:bg-orange-500 hover:text-white-500 transition-all text-orange-500 cursor-pointer"
              onClick={() => sliderRef?.slickNext()}
            >
              <Image
                alt="arrow-next"
                src="/assets/Icon/eva_arrow-next-fill.svg"
                className="h-6 w-6"
                height={24}
                width={24}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
      {bank && (
        <Popup isVisible={showPopup} onClose={togglePopup}>
          <header className="border-b pb-4 flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-100 flex items-center justify-center rounded-full">
              <Image
                src={bank.icon || "/default-icon.png"}
                alt={bank.name || "default alt text"}
                width={48}
                height={48}
                style={{ objectFit: "contain" }}
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{bank.name}</h2>
              <p className="text-sm text-gray-500">{bank.details?.product}</p>
            </div>
          </header>
          <div className="mt-6">
            <details className="border rounded-lg mb-4">
              <summary className="p-4 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                Условия
              </summary>
              <div className="p-4 space-y-2">
                <p>
                  <strong>Сумма:</strong> {bank.details?.amount || "N/A"}
                </p>
                <p>
                  <strong>Срок:</strong> {bank.details?.term || "N/A"}
                </p>
                <p>
                  <strong>Ставка:</strong> {bank.details?.rate || "N/A"}
                </p>
                <p>
                  <strong>ГЭСВ:</strong> {bank.details?.GESV || "N/A"}
                </p>
              </div>
            </details>

            <details className="border rounded-lg mb-4">
              <summary className="p-4 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                Об организации
              </summary>
              <div className="p-4 space-y-2">
                <p>
                  <strong>Адрес:</strong>{" "}
                  {bank.details?.organization_info?.address || "N/A"}
                </p>
                <p>
                  <strong>Телефон:</strong>{" "}
                  {bank.details?.organization_info?.phone || "N/A"}
                </p>
                <p>
                  <strong>Веб-сайт:</strong>{" "}
                  <a
                    href={bank.details?.organization_info?.website || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    {bank.details?.organization_info?.website || "N/A"}
                  </a>
                </p>
              </div>
            </details>

            {bank.details?.advantages && bank.details.advantages.length > 0 && (
              <details className="border rounded-lg mb-4">
                <summary className="p-4 cursor-pointer font-semibold text-gray-700 hover:bg-gray-100">
                  Преимущества
                </summary>
                <div className="p-4 space-y-2">
                  <ul className="list-disc pl-6 text-gray-700">
                    {bank.details.advantages.map((adv: string, idx: number) => (
                      <li key={idx}>{adv}</li>
                    ))}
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
        </Popup>
      )}
    </>
  );
};

export default BestOffers;
