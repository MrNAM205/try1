export type AffidavitType = "Status Correction" | "Trust Declaration" | "Debt Discharge" | "Endorsement Allonge" | "Lineage Declaration" | "Accepted for Value";
export type LetterType = 
  "Vital Records Request" | 
  "Denial Follow-up" | 
  "EDGAR/CUSIP Inquiry" | 
  "UCC Filing Inquiry" |
  "Vital Records Specificity Demand" |
  "UCC-1 Collateral Addendum" |
  "CUSIP Data Verification" |
  "FCRA 609 Dispute";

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

export type CorrespondenceStatus = "Open" | "Closed" | "Appealed";

export interface CorrespondenceItem {
  id: number;
  date: string;
  agency: string;
  agent: string;
  contactMethod: "Phone" | "Certified Mail" | "In-Person";
  requestSummary: string;
  responseSummary: string;
  citedPolicies: string;
  status: CorrespondenceStatus;
}
