// app/company/[slug]/page.tsx

import React from "react";
import CompanyProfile from "@/components/companyProfile/CompanyProfile";
import fs from "fs/promises";
import path from "path";
import { notFound } from "next/navigation";
import { Entry } from "@/types/Entry"; // Import the Entry type
import { Metadata } from "next";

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

export async function generateMetadata({ params }: Params): Promise<Metadata> {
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
      return {
        title: "Компания не найдена | Zaimyinfo.Kz",
        description: "К сожалению, запрашиваемая компания не найдена.",
        robots: "noindex, nofollow",
      };
    }

    return {
      title: `${company.name} - Получите кредит за 5 минут | Zaimyinfo.Kz`,
      description: company.details?.product || "Описание компании.",
      openGraph: {
        title: `${company.name} | Zaimyinfo.Kz`,
        description: company.details?.description || "Описание компании.",
        url: `https://yourwebsite.com/company/${slug}`,
        type: "website",
        images: [
          {
            url:
              company.icon ||
              "https://yourwebsite.com/images/default-og-image.png",
            width: 800,
            height: 600,
            alt: `${company.name} logo`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${company.name} | Zaimyinfo.Kz`,
        description: company.details?.description || "Описание компании.",
      },
      icons: {
        icon: company.icon || "/favicon/favicon.ico", // Corrected path
        apple: "/favicon/apple-icon-180x180.png",
      },
      authors: [{ name: "bezhan kalichava", url: "/" }],
      robots: "index, follow",
    };
  } catch (error) {
    console.error("Error reading or parsing microCompanies.json:", error);
    return {
      title: "Ошибка загрузки страницы | Zaimyinfo.Kz",
      description: "Произошла ошибка при загрузке информации о компании.",
      robots: "noindex, nofollow",
    };
  }
}

export default CompanyPage;
