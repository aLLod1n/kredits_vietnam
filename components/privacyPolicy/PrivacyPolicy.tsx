"use client";

import React, { FC } from "react";

const PrivacyPolicy: FC = () => {
  return (
    <div className="flex flex-col py-10 sm:py-16 gap-20 fade-up" id="faq2">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-8 xl:px-16 mt-16 ">
        <div className="mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-blue-500 mb-6">
            Политика конфиденциальности
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Добро пожаловать на Zaim Online! Мы уважаем вашу конфиденциальность
            и стремимся защитить ваши персональные данные. В данном документе
            описывается, как мы собираем, используем и защищаем вашу информацию.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Сбор информации
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Мы собираем данные, которые вы предоставляете при регистрации,
              оформлении заказов или взаимодействии с платформой. Эти данные
              включают имя, адрес электронной почты, контактную информацию и
              другие детали, необходимые для предоставления наших услуг.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Использование данных
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Ваши данные используются для предоставления услуг, улучшения
              функциональности платформы, обработки заказов и коммуникации с
              вами. Мы также можем использовать анонимизированные данные для
              аналитики.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Защита данных
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Мы принимаем все необходимые меры для защиты ваших данных от
              несанкционированного доступа, изменения или удаления, используя
              современные технологии и протоколы безопасности.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Общий доступ к данным
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Мы не передаем ваши персональные данные третьим лицам без вашего
              согласия, за исключением случаев, предусмотренных законом.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
