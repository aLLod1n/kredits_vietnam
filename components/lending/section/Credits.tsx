"use client";

import BankCard from "../../card/Bankcard";
import ButtonPrimary from "../../button/ButtonPrimary";
import Link from "next/link";
import Filter from "@/components/filter/Filter";

interface OrganizationInfo {
  phone: string;
  address: string;
  website: string;
  license: string;
  BIN: string;
}

interface BankDetails {
  product: string;
  amount: string;
  term: string;
  rate: string;
  repayment: string;
  GESV: string;
  advantages: string[];
  organization_info: OrganizationInfo;
  updated_at: string;
}

interface Bank {
  name: string;
  logoUrl: string;
  link: string;
  rating: number;
  amountRange: string;
  terms: string;
  rate: string;
  organization: string;
  icon: string;
  details: BankDetails;
}

interface CraditsProps {
  banks: Bank[];
  title: string;
  button: string;
  filter: boolean;
}

const Cradits = ({ banks, title, button, filter }: CraditsProps) => {
  return (
    <div
      className="max-w-screen-xl mt-8 mb-6 sm:mt-14 sm:mb-14 px-6 sm:px-8 lg:px-16 mx-auto flex flex-col fade-up"
      id="banks"
    >
      <h2 className="text-3xl lg:text-4xl font-medium leading-relaxed text-black-500-600 mb-8">
        {title}
      </h2>
      <p className="text-base text-gray-600 leading-relaxed mb-6  pb-2">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere vitae
        laborum voluptates aut ea rerum esse qui, quo alias possimus, quam
        aliquid nam, earum suscipit non magnam tempora itaque corporis.
      </p>
      {filter && <Filter />}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {banks?.map((bank) => (
          <BankCard key={bank.name} bank={bank} />
        ))}
      </div>
      <Link href="/zaimy-online" className="flex justify-center">
        {button && (
          <ButtonPrimary className="w-full bg-white text-black border border-blue-500">
            {button}
          </ButtonPrimary>
        )}
      </Link>
    </div>
  );
};

export default Cradits;
