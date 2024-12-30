// app/company/[slug]/page.tsx

import React from "react";
import CompanyProfile from "@/components/companyProfile/CompanyProfile";
import fs from "fs/promises";
import path from "path";
import { notFound } from "next/navigation";
import { Entry } from "@/types/Entry"; // Import the Entry type

interface Params {
  params: {
    slug: string;
  };
}

const CompanyPage = async ({ params }: Params) => {
  const { slug } = params;

  const filePath = path.join(process.cwd(), "data", "microCompanies.json");

  try {
    const jsonData = await fs.readFile(filePath, "utf-8");

    const rawCompanies: any[] = JSON.parse(jsonData);

    const companies: Entry[] = rawCompanies.map((c, index) => ({
      ...c,
      id: Number(c.Id) || index + 1,
      type: (c.type as "microcredit" | "bank") || "microcredit",
      slug: c.slug || `slug-${index}`,
      name: c.name || "Unnamed Company",
      details: {
        ...c.details,
        payment_methods: c.details?.payment_methods || [],
        repayment_methods: c.details?.repayment_methods || [],
        payment_types: c.details?.payment_types || [],
        conditions: c.details?.conditions || {},
        documents: c.details?.documents || [],
        early_repayment: c.details?.early_repayment || {},
      },
    }));

    const company: Entry | undefined = companies.find((c) => c.slug === slug);

    if (!company) {
      notFound();
    }

    return <CompanyProfile company={company} />;
  } catch (error) {
    console.error("Error reading or parsing microCompanies.json:", error);
    notFound();
  }
};

export default CompanyPage;
