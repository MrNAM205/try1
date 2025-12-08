// src/domain/LegalTerm.ts
export interface LegalTerm {
  id: string;
  term: string;
  definition: string;
  source: 'Black\'s' | 'Ballentine\'s' | 'Bouvier\'s' | 'USCourts' | 'DOJ' | 'MerriamWebster';
  citation?: string;
  riskLevel?: 'Authoritative' | 'Historic' | 'PlainLanguage';
}
