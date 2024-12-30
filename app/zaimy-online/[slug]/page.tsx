// app/company/[slug]/page.js
import React from "react";
import CompanyProfile from "@/components/companyProfile/CompanyProfile";
import fs from "fs/promises";
import path from "path";
import { notFound } from "next/navigation";

interface Params {
  params: {
    slug: string;
  };
}

const CompanyPage = async ({ params }: Params) => {
  const { slug } = params;

  const filePath = path.join(process.cwd(), "data", "microCompanies.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const companies = JSON.parse(jsonData);

  interface Company {
    slug: string;
    name: string;
  }

  const company: Company | undefined = companies.find(
    (c: Company) => c.slug === slug
  );

  if (!company) {
    notFound();
  }

  return <CompanyProfile company={company} />;
};

export default CompanyPage;
