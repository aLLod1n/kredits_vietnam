import React from "react";

const TermsOfUse: React.FC = () => {
  return (
    <div className="flex flex-col justify-center min-h-screen gap-20 fade-up">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-8 xl:px-16 mt-16">
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-500 mb-6">
            Условия использования
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Добро пожаловать на Zaim Online! Используя нашу платформу, вы
            соглашаетесь соблюдать следующие условия использования, которые
            регулируют ваши отношения с Zaim Online в рамках данного сайта.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-blue-500 bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Введение</h2>
            <p className="text-gray-600">
              Добро пожаловать на нашу платформу. Используя сайт, вы принимаете
              данные условия.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Использование платформы
            </h2>
            <p className="text-gray-600">
              Содержимое сайта предоставляется для общего ознакомления.
              Несанкционированное использование запрещено.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Ответственность пользователя
            </h2>
            <p className="text-gray-600">
              Пользователь обязан убедиться, что предоставляемая информация
              соответствует его требованиям.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Ограничение ответственности
            </h2>
            <p className="text-gray-600">
              Мы не несем ответственности за убытки, связанные с использованием
              платформы.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Изменения условий
            </h2>
            <p className="text-gray-600">
              Мы оставляем за собой право изменять условия без предварительного
              уведомления.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Контакты</h2>
            <p className="text-gray-600">
              Если у вас есть вопросы, свяжитесь с нами по адресу{" "}
              <a
                href="mailto:support@zaimonline.com"
                className="text-blue-500 hover:underline"
              >
                support@zaimonline.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
