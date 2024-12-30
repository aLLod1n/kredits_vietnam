// src/utils/filterEntries.ts

import { Entry } from "@/types/Entry";

/**
 * Filters entries based on their type.
 * @param entries - Array of entries.
 * @param type - Type to filter by ("microcredit" or "bank").
 * @returns Filtered array of entries.
 */
export const filterByType = (
  entries: Entry[],
  type: "microcredit" | "bank"
): Entry[] => {
  return entries.filter((entry) => entry.type === type);
};

/**
 * Returns unique entries based on a specified key.
 * @param entries - Array of entries.
 * @param key - Key to determine uniqueness.
 * @returns Array of unique entries.
 */
export const getUniqueEntries = (
  entries: Entry[],
  key: keyof Entry
): Entry[] => {
  const uniqueMap = new Map<string, Entry>();
  entries.forEach((entry) => {
    uniqueMap.set(entry[key] as unknown as string, entry);
  });
  return Array.from(uniqueMap.values());
};
