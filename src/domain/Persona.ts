// src/domain/Persona.ts
export interface Persona {
  id: string;
  givenName: string;
  familyName: string;
  tradeNameAllCaps: string;
  mailingAddress: string;        // deliverable postal address
  domicileDeclaration: string;   // sovereign narrative declaration
  keyPairId: string;             // link to crypto identity
  createdAt: string;
}
