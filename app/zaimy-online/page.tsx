import { FC } from "react";
import Credits from "@/components/lending/section/Credits";
import Hero from "@/components/lending/section/Hero";
import { micro } from "../../data/micro";

const Page: FC = () => {
  return (
    <div>
      <Hero img="/assets/zaimonline.jpg" />
      <Credits
        filter={true}
        banks={micro}
        title="Zaimi Microcredits"
        button="Посмотреть все компании"
      />
    </div>
  );
};

export default Page;
