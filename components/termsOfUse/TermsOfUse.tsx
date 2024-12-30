"use client";

import React, { FC } from "react";

const TermsOfUse: FC = () => {
  return (
    <div className="flex flex-col py-10 sm:py-16 gap-20 fade-up" id="faq2">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-8 xl:px-16 mt-16">
        <div className="mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-blue-500 mb-6">
            Пользовательское соглашение
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Представленный документ обозначает правила использования сервиса и
            предоставленной на этом сайте информации. В нем прописаны
            обязанности сторон – администрации ресурса и пользователей.
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
            Использование информации на сайте
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Для кого предназначена информация?
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Все данные, которые предоставляются нами на сайте, предназначены
              для пользователей, ищущих информацию о выгодных кредитных
              предложениях и займах. Сервис создан для поиска кредитных
              предложений.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Как использовать предоставленные данные?
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Все данные, которые предоставляются пользователю на сайте, носят
              исключительно ознакомительный характер. Они не являются
              персональной рекомендацией от редакции нашего сервиса.
            </p>
          </div>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 my-4">
          Права и обязанности пользователей:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Обязательства соблюдать правила сайта
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Пользователь, регистрируясь на сайте, соглашается с тем, что он
              обязан соблюдать правила сервиса. Также в его обязанности входит
              соблюдение законов Казахстана при использовании услуг сайта.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Ответственность за использование предоставленной информации
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Пользователи должны понимать и принимать тот факт, что
              ответственность за принятые ими решения на основе предоставляемой
              сайтом информации возлагается на них.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Права и обязанности администрации сайта
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Если со стороны клиентов будут обнаружены нарушения, наш сайт
              оставляет за собой право ограничивать доступ пользователя к
              контенту. Также мы имеем право вносить изменения в контент.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Партнерские ссылки и отказ от ответственности
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Наш сайт не несет ответственности за качество предоставляемых
              услуг финансовыми компаниями. Мы не предоставляем финансовых
              услуг, а работаем по партнерской модели.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Изменения в пользовательском соглашении
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Мы оставляем за собой право менять или обновлять условия
              пользовательского соглашения. Об изменениях на сайте
              предварительно будет размещено соответствующее уведомление.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Контактная информация
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Пользователям для решения любых вопросов доступна форма обратной
              связи и email. Вы можете связываться с нами для решения любых
              вопросов.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
