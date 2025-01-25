// src/types/Entry.ts

export type EntryType = "microcredit" | "bank";

export interface BaseEntry {
  id: number;
  type: EntryType;
  slug: string;
  affiliate?: string;
  name: string;
  icon?: string;
  rating?: string;
  details: BaseDetails;
}

export interface BaseDetails {
  product?: string;
  description?: string;
  amount?: string;
  term?: string;
  rate?: string;
  GESV?: string;
  repayment?: string;
  advantages?: string[];
  updated_at?: string;
}

export interface MicrocreditDetails extends BaseDetails {
  organization_info?: MicrocreditOrganizationInfo;
}

export interface BankDetails extends BaseDetails {
  payment_methods?: string[];
  repayment_methods?: string[];
  payment_types?: string[];
  conditions?: Conditions;
  documents?: string[];
  early_repayment?: EarlyRepayment;
  organization_info?: BankOrganizationInfo;
}

export interface MicrocreditEntry extends BaseEntry {
  type: "microcredit";
  details: MicrocreditDetails;
}

export interface BankEntry extends BaseEntry {
  type: "bank";
  details: BankDetails;
}

export type Entry = MicrocreditEntry | BankEntry;

export interface MicrocreditOrganizationInfo {
  phone?: string;
  address?: string;
  website?: string;
  license?: string;
  BIN?: string;
  director?: string;
}

export interface BankOrganizationInfo {
  phone?: string;
  address?: string;
  website?: string;
  license?: string;
  BIN?: string;
  director?: string;
}

export interface Conditions {
  age?: string;
  GESV?: string;
  registration?: string[];
  purpose?: string[];
  categories?: string[];
}

export interface EarlyRepayment {
  description?: string;
}

