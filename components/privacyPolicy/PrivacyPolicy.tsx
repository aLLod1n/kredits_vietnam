"use client";

import React, { FC } from "react";
import { useFade } from "@/hooks/useFade";

const PrivacyPolicy: FC = () => {
  useFade({ direction: "up", options: [".fade-up"] });
  return (
    <div className="flex flex-col py-10 sm:py-16 gap-20 fade-up" id="faq2">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-8 xl:px-16 mt-16 ">
        <div className="mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-blue-500 mb-6">
            Политика конфиденциальности
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Наш сервис уважает конфиденциальность клиентов. Мы принимаем все
            необходимые меры для того, чтобы защитить ваши личные данные,
            которые собираются на нашем сайте.
          </p>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
          Какие данные мы собираем?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Использование Google Analytics
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Инструменты Google Analitycs помогают проводить анализ поведения
              пользователей на нашем сайте, что включает просмотр страниц,
              время, проведенное на нашем сайте.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Использование Google Search Console
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Google Search Console помогает получать информацию о том, как
              пользователи видят сайт в поисковых системах. Этот инструмент
              помогает устранять ошибки, оптимизирует контент.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Использование SEO-инструментов
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Собранные на сайте данные используются для улучшения SEO. Они
              помогают собрать информацию, которая поможет сделать контент более
              качественным и таким, что соответствует требованиям клиентов.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Цели использования собранной информации
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Информация и данные, которые были собраны, используются для
              проведения анализа эффективности сайта. Это делается с целью
              повышения качества предоставляемых клиентам услуг.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Как мы защищаем ваши данные?
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Для защиты аналитической информации наших клиентов от
              несанкционированного доступа нами принимаются стандартные меры
              безопасности. Пользователи могут быть уверены, что их персональная
              информация не окажется в руках третьих лиц.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Передача данных третьим лицам
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Пользовательские данные, собранные нами на сайте, не передаются
              третьим лицам. Все партнерские ссылки, которые опубликованы на
              ресурсе, указываются для повышения удобства клиентов.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Использование cookies
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Использование Cookies дает возможность нам изучить и
              проанализировать посещение пользователями страниц. Собранные
              данные используются для улучшения сайта и его функционала.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Ссылки на сторонние ресурсы
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Наш сайт может содержать ссылки на другие, сторонние ресурсы.
              Переходя по ним, следует помнить, что у этих ресурсов есть свои
              политики конфиденциальности.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Изменения в политике конфиденциальности
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Администрация нашего ресурса оставляет за собой право вносить
              изменения в политику конфиденциальности. Об этом мы уведомляем
              клиентов сайта, разместив соответствующее сообщение на ресурсе.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Контактная информация
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Если у вас возникли вопросы к нам, вы можете задать их нашим
              сотрудникам. Для этого нами предоставляется контактная форма и
              email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
