import { FC } from "react";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import microCompanies from "../../../data/microCompanies.json";

const Page: FC = () => {
  return (
    <>
      <Hero img="/assets/dowtrand.webp" />
      <Credits
        moreButton={false}
        filter={true}
        banks={microCompanies}
        title="Zaimi Microcredits"
        button="Посмотреть все компании"
      />
    </>
  );
};

export default Page;
