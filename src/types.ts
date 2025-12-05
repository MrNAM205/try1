export type AffidavitType = "Status Correction" | "Trust Declaration" | "Debt Discharge";

export interface LegalReference {
  title: string;
  description: string;
  url: string;
}

export interface ChecklistItem {
  title: string;
  description: string;
  completed: boolean;
}
