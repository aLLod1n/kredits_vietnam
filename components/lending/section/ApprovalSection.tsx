"use client";

import Image from "next/image";

const ApprovalSection = () => {
  return (
    <div
      className="max-w-screen-xl mt-12 mb-6 sm:mt-16 sm:mb-16 px-6 sm:px-8 lg:px-16 mx-auto fade-up"
      id="approval"
    >
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between lg:space-x-8">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left w-full lg:w-1/2 mb-8 lg:mb-0">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-medium leading-relaxed text-gray-800 mb-6">
            Процент одобренных кредитов
          </h3>
          <Image
            src="/assets/percentage.png"
            width={300}
            height={300}
            alt="Percentage"
            className="mx-auto lg:mx-0"
            loading="lazy"
            sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="flex flex-col items-center lg:items-start justify-between text-center lg:text-left lg:pl-8 w-full lg:w-1/2">
          <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
            Мы рады сообщить, что <b>75%</b> наших пользователей успешно
            получили одобрение на свои займы. Это означает, что у вас есть
            отличные шансы получить необходимую финансовую поддержку быстро и
            без лишних сложностей!
          </p>
          <div className="grid grid-cols-2 gap-4 sm:gap-8 w-full">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                75%
              </div>
              <p className="mt-4 text-base sm:text-lg text-gray-800 font-medium">
                Одобренный
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                25%
              </div>
              <p className="mt-4 text-base sm:text-lg text-gray-800 font-medium">
                Отклоненный
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalSection;
