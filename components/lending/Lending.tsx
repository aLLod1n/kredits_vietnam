// src/pages/lending.tsx

"use client";

import React from "react";
import Calculator from "@/components/calculator/Calculator";
import Hero from "@/components/lending/section/Hero";
import Partners from "@/components/partners/Partners";
import Cradits from "@/components/lending/section/Credits";
import ExchangeRate from "@/components/lending/section/ExchangeRate";
import BestOffers from "@/components/lending/section/BestOffers";
import Offers from "@/components/lending/section/Offers";
import ApprovalSection from "@/components/lending/section/ApprovalSection";
import FAQ1 from "@/components/lending/section/FAQ1";
import { useFade } from "@/hooks/useFade";
import microCompanies from "@/data/microCompanies.json";
import { Entry } from "@/types/Entry";
import { normalizeEntries } from "@/utils/normalizeData";
import InfoSection from "./section/InfoSection";
import { faqs } from "./content";
import { infosection } from "./content";

interface LendingProps {
  rates: { [key: string]: number };
  currencies: string[];
  error: string | null;
  uniqueLogos: { id: string; src: string }[];
}

const Lending: React.FC<LendingProps> = ({
  rates,
  currencies,
  error,
  uniqueLogos,
}) => {
  useFade({ direction: "up", options: [".fade-up"] });

  const normalizedEntries: Entry[] = normalizeEntries(microCompanies);

  const microcredits: Entry[] = normalizedEntries.filter(
    (entry) => entry.type === "microcredit"
  );

  const banks: Entry[] = normalizedEntries.filter(
    (entry) => entry.type === "bank"
  );

  const firstFourMicro = microcredits.slice(0, 4).map((item) => ({
    ...item,
    name: item.name || "Unnamed Microcredit",
    slug: item.slug || "#",
  }));

  const uniqueBanksMap = new Map<string, Entry>();
  banks.forEach((bank) => {
    if (!uniqueBanksMap.has(bank.name)) {
      uniqueBanksMap.set(bank.name, bank);
    }
  });
  const uniqueBanks = Array.from(uniqueBanksMap.values());

  const fourUniqueBanks = uniqueBanks.slice(0, 4).map((bank) => ({
    ...bank,
    name: bank.name || "Unnamed Bank",
    slug: bank.slug || "#",
  }));

  return (
    <main className="relative">
      <Calculator />
      <Hero
        img="/assets/hero.jpg"
        alt="Сравнение онлайн кредитов и займов в Казахстане – лучшие предложения"
        title="Все онлайн кредиты в Казахстане"
        description="Сравните все онлайн-кредиты в одном месте."
      />
      <Partners uniqueLogos={uniqueLogos} />
      <Cradits
        moreButton={true}
        filter={false}
        banks={firstFourMicro}
        title="Кредиты онлайн"
        text="Получить кредит в банке не всегда представляется возможным. Там нередко требуют много документов, поручителей, справки о доходах. И даже после этого решение может быть принято не в пользу клиента. Онлайн-Кредиты в Казахстане – это быстрый и удобный способ получить займ, не выходя из дома. Клиент может выбрать выгодное для себя предложение, ознакомиться с процентами, выбрать срок кредитования, отправить заявку сразу в несколько компаний и мгновенно получить ответ на свой запрос. Оформляйте кредит, выбрав нужную компанию, и пользуйтесь деньгами уже сегодня!
"
        button="Посмотреть все компании"
      />
      <Cradits
        moreButton={true}
        filter={false}
        banks={firstFourMicro}
        title="Микрокредиты онлайн"
        text="Среди потребителей пользуются спросом микрокредиты. Их еще называют ссудой до зарплаты. Это обуславливается тем, что проблемы с деньгами могут возникнуть в любой момент, когда займ нужен уже сейчас. Но обращение в банк занимает много времени и требует сбора пакета документов. А если у заемщика была просрочка по какому-либо кредиту или он на пенсии, то его ждет отказ. МФО в отличие от банков выдвигают меньше условий. Там могут получить ссуду даже клиенты с плохой кредитной историей, студенты, пенсионеры."
        button="Посмотреть все компании"
      />
      <Cradits
        moreButton={true}
        banks={fourUniqueBanks}
        title="Долгосрочные кредиты"
        text="Долгосрочные кредиты берутся на крупные суммы. Они предназначены для больших покупок, на которые может не оказаться у заемщика денег, а приобрести товар или заплатить за что-либо деньги нужно уже сейчас. Такие кредиты выдаются банками и МФО. Однако, в отличие от микрокредитов их дают на долгий срок – 6, 12 месяцев или несколько лет. На выданную заемщику сумму насчитываются проценты. Оформление долгосрочных кредитов онлайн могут себе позволить люди, у которых нет постоянного места работы или были просрочки по другим кредитам. При оформлении такого займа процентная ставка подбирается индивидуально. Иногда от клиентов требуется предоставление дополнительных документов."
        button="Посмотреть все компании"
        filter={false}
      />
      <div id="exchange-rates">
        <ExchangeRate rates={rates} currencies={currencies} error={error} />
      </div>
      <BestOffers />
      <Offers />
      <ApprovalSection />
      <FAQ1 faqs={faqs} lending={true} />
      <InfoSection infosection={infosection} h2Indices={[0, 1, 4]} />
    </main>
  );
};

export default Lending;
