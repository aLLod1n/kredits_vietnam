// src/utils/normalizeData.ts

import { Entry, EntryType } from "../types/Entry";

export const normalizeEntries = (rawData: any[]): Entry[] => {
  return rawData
    .map((item, index) => {
      const type: EntryType = item.type;

      // Basic validation
      if (
        !type ||
        !item.slug ||
        (!item.name && type === "microcredit") ||
        (!item.name && type === "bank")
      ) {
        console.warn(`Entry at index ${index} is missing required fields.`);
        return null;
      }

      let id: number;

      if (type === "microcredit") {
        // Handle 'id' as number
        id = typeof item.id === "number" ? item.id : index + 1; // Assign unique id if missing or not number
        return {
          id,
          type: "microcredit",
          slug: item.slug,
          affiliate: item.affiliate || "",
          organization: item.organization || "",
          name: item.name || "Unnamed Microcredit",
          icon: item.icon || "",
          rating: item.rating || "",
          details: {
            product: item.details.product || "",
            description: item.details.description || "",
            amount: item.details.amount || "",
            term: item.details.term || "",
            rate: item.details.rate || "",
            GESV: item.details.GESV || "",
            repayment: item.details.repayment || "",
            advantages: item.details.advantages || [],
            organization_info: item.details.organization_info || {},
            updated_at: item.details.updated_at || "",
          },
        } as Entry;
      } else if (type === "bank") {
        // Handle 'Id' or 'id' field
        if (typeof item.id === "number") {
          id = item.id;
        } else if (typeof item.Id === "string") {
          const parsedId = parseInt(item.Id, 10);
          id = isNaN(parsedId) ? index + 1 : parsedId;
        } else {
          id = index + 1; // Assign unique id if 'id' and 'Id' are missing
        }

        return {
          id,
          type: "bank",
          slug: item.slug,
          name: item.bank || item.name || "Unnamed Bank",
          icon: item.icon || "",
          rating: item.rating || "",
          details: {
            product: item.details.product || "",
            description: item.details.description || "",
            amount: item.details.amount || "",
            term: item.details.term || "",
            rate: item.details.rate || "",
            GESV: item.details.GESV || "",
            repayment: item.details.repayment || "",
            payment_methods: item.details.payment_methods || [],
            repayment_methods: item.details.repayment_methods || [],
            payment_types: item.details.payment_types || [],
            conditions: item.details.conditions || {},
            documents: item.details.documents || [],
            early_repayment: item.details.early_repayment || {},
            organization_info: item.details.organization_info || {},
            updated_at: item.details.updated_at || "",
          },
        } as Entry;
      } else {
        console.warn(`Unknown type '${type}' at index ${index}.`);
        return null;
      }
    })
    .filter((entry): entry is Entry => entry !== null);
};
