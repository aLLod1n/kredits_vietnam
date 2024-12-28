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

  // Path to the companies data
  const filePath = path.join(process.cwd(), "data", "companies.json");
  const jsonData = await fs.readFile(filePath, "utf-8");
  const companies = JSON.parse(jsonData);

  // Find the company by slug
  interface Company {
    slug: string;
    name: string;
    // Add other properties of the company as needed
  }

  const company: Company | undefined = companies.find(
    (c: Company) => c.slug === slug
  );

  if (!company) {
    notFound(); // Triggers a 404 page
  }

  return <CompanyProfile company={company} />;
};

export default CompanyPage;
