import type { Metadata } from "next";
import { FC } from "react";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../data/microCompanies.json";
import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";
import FAQ1 from "@/components/lending/section/FAQ1";
import InfoSection from "@/components/lending/section/InfoSection";
import { faqs, infosection } from "./content";

export const metadata: Metadata = {
  title: "Займ онлайн  24/7: Получите деньги за 5 минут | Zaimyinfo.Kz",
  description:
    "Все онлайн микрозаймы в Казахстане на 💳 карту с ставкой от 0.01% в день. Сравните компании, быстро, без отказа, справок и поручителей.",
  robots: "follow, index",
  icons: {
    icon: "/favicon//favicon.ico",
    apple: "/favicon/apple-icon-180x180.png",
  },
  authors: [{ name: "bezhan kalichava", url: "/" }],
};

const Page: FC = () => {
  const normalizedEntries: Entry[] = normalizeEntries(microCompanies);

  const microcredits: Entry[] = normalizedEntries.filter(
    (entry) => entry.type === "microcredit"
  );

  return (
    <>
      <Hero
        img="/assets/zaimonline.jpg"
        alt="Выбор выгодного микрозайма с низкой ставкой"
        title="Все займы и микрокредиты в Казахстане"
        description="Сравните все займы и микрокредиты в одном месте."
      />
      <Credits
        moreButton={false}
        filter={true}
        banks={microcredits}
        title="Лучшие Условия для Быстрых Займов"
        text="У каждого бывают ситуации, когда срочно понадобились деньги. Но не всегда есть возможность получить кредит в банке. Да и нет гарантии, что банк выдаст кредит. Если у клиента плохая кредитная история, то ему никто в банке не даст ссуду. И в этом случае выручат займы онлайн и микрокредиты. Для их оформления не нужно специально ехать в офис кредитора, собирать множество документов. Это делается онлайн. Заполняйте заявку и получите ваши деньги!"
        button="Посмотреть все компании"
      />
      <FAQ1 faqs={faqs} lending={false} />
      <InfoSection infosection={infosection} h2Indices={[0, 1, 2, 3]} />
      <div className="max-w-screen-xl mx-auto mt-12 mb-6 sm:mt-16 sm:mb-16 px-4 sm:px-6 lg:px-16 bg-white  rounded-lg">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 mb-4 sm:mb-6">
          Виды Займов Онлайн
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              На Карту
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Главное преимущество займов и микрокредитов онлайн – это быстрота
              их выдачи. Одобряются заявки чаще и быстрее, что позволяет
              заемщику в короткие сроки решить внезапно возникшие финансовые
              трудности. Для выдачи займов достаточно лишь паспортных данных и
              сведений из кредитной истории (некоторые компании выдают займы
              даже если кредитная история плохая). После одобрения заявки деньги
              в кратчайшие сроки поступают на карту клиента. Это безопасный и
              быстрый способ получить займ, потому что средства поступают на
              карту в считанные минуты. Микрофинансовые организации заботятся о
              безопасности данных клиентов, внедряя новые протоколы защиты и
              шифрования. Это обеспечивает защиту и конфиденциальность данных,
              когда осуществляется их передача через интернет.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Без Отказа
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Компании, выдающие займы онлайн, выдвигают к клиентам минимальные
              требования. Не каждый банк готов выдать пенсионеру, студенту или
              человеку без официального трудоустройства займ. Однако в МФО эти
              категории граждан могут получить ссуду. Микрофинансовые
              организации не предъявляют жестких требований к заемщикам. Чтобы
              получить займ без отказа, следует отправлять через сервис заявку
              сразу в несколько компаний. Так будет выше шанс того, что запрос
              будет одобрен. А также у клиента будет возможность выбрать более
              выгодное предложение. Даже если у заемщика плохая кредитная
              история, есть МФО, которые готовы выдать ему ссуду.
            </p>
          </div>

          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              До Зарплаты
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Микрозаймы выдаются на меньшие суммы, чем банковские кредиты.
              Пользователь может рассчитывать на такой займ, если ему срочно
              понадобились деньги – на покупку, ремонт, лечение и другие срочные
              нужды. Такие кредиты берут, когда до следующей зарплаты еще
              далеко, а деньги нужны уже сейчас. Их легко получить, потому что к
              заемщикам не выдвигают слишком много требований. Вся процедура
              осуществляется онлайн без посещения отделений компаний. Их выдают
              на сроки от 3 до 30 дней. Нередко компании предлагают пролонгацию
              займа, когда человек платить в конце срока только проценты и
              продолжает пользоваться дальше микрозаймом. Чем быстрее ссуда
              погашается, тем меньший процент платить клиент.
            </p>
          </div>
          <div className="border border-blue-500 bg-gray-50 p-4 sm:p-6 rounded-lg shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Без Процентов
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Бытует мнение, что МФО устанавливают высокие процентные ставки на
              онлайн займы. Однако это не совсем так. Многие компании имеют
              программу лояльности. Для новых клиентов они предлагают займы по
              низким ставкам – от 0,5% в сутки. Некоторые новые организации
              могут предложить ссуду до 5 дней без процентов. Им нужно привлечь
              новых клиентов, и такой шаг помогает им зарабатывать репутацию.
              Поэтому новые клиенты могут выгодно взять кредит, не слишком
              переплачивая по процентной ставке. Первый займ всегда выгоден,
              причем больше клиенту, чем самой компании.
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-screen-xl mx-auto mt-12 mb-6 sm:mt-16 sm:mb-16 px-4 sm:px-6 lg:px-16 bg-white  rounded-lg">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 mb-4 sm:mb-6">
          Выберите Лучший Займ и Получите Деньги Уже Сегодня!
        </h2>
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
          Жизненные ситуации бывают разные. И когда срочно требуются деньги, не
          всегда удобно просить их у друзей, родственников или обращаться в
          банк. В любой ситуации готовы выручить МФО. Вы можете быстро оформить
          займ и получить через несколько минут на карту средства, не выходя из
          дома. Выбирайте лучший займ или микрокредит и пользуйтесь деньгами уже
          сегодня!
        </p>
      </div>
    </>
  );
};

export default Page;
