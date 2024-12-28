import { FC } from "react";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import { micro } from "../../../data/micro";

const Page: FC = () => {
  return (
    <>
      <Hero img="/assets/dowtrand.webp" />
      <Credits
        moreButton={false}
        filter={true}
        banks={micro.filter(bank => bank.slug !== undefined)}
        title="Zaimi Microcredits"
        button="Посмотреть все компании"
      />
    </>
  );
};

export default Page;
