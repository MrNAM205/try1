import { AffidavitType, LegalReference, ChecklistItem, LetterType } from "../types";

export const LONG_FORM_BC_STEPS: ChecklistItem[] = [
    {
        title: "Step 1: Identify the Correct Agency",
        description: "Identify the vital records office in the state or county where you were born. This is usually a state's Department of Health or a county clerk's office.",
        completed: false,
    },
    {
        title: "Step 2: Request the 'Long-Form' or 'Full' Copy",
        description: "When ordering, specifically request the 'long-form', 'full', or 'vault' copy of your birth certificate. This version contains more detailed information than the short-form, including the registration/file number.",
        completed: false,
    },
    {
        title: "Step 3: Provide Necessary Documentation",
        description: "You will likely need to provide a copy of your photo ID and payment for the fee. Check the agency's website for specific requirements.",
        completed: false,
    },
    {
        title: "Step 4: Submit Your Request",
        description: "Submit your request online, by mail, or in person, as per the agency's instructions. Be sure to keep a copy of your request for your records.",
        completed: false,
    },
];

export const IDENTITY = {
  title: "Identity Verification",
  description: "Verify your identity using these scripts.",
  scripts: [
    {
      title: "SSN Verification",
      description: "Verify your Social Security Number.",
      script: "ssn-verify.txt"
    },
    {
      title: "Name Verification",
      description: "Verify your full legal name.",
      script: "name-verify.txt"
    },
    {
        title: "Vital Statistics",
        description: "Verify your vital statistics.",
        script: "vital-stats.txt"
    }
  ]
};

export const BC_STEPS: ChecklistItem[] = [
  {
    title: "Step 1: Obtain a Certified Copy",
    description: "To begin, you need an official, certified copy of your birth certificate. You can typically order this from the vital records office of the state where you were born. Ensure it is a long-form or full-size copy, as these contain the most information.",
    completed: false
  },
  {
    title: "Step 2: Authenticate the Signature",
    description: "Once you have the certified copy, you need to authenticate the signature of the State Registrar. This is done by taking the birth certificate to the Secretary of State's office in the same state. They will verify that the signature is genuine and attach a certificate of authentication.",
    completed: false
  },
  {
    title: "Step 3: Get a Certificate of Apostille",
    description: "For international recognition of your status, you will need an Apostille. This is a certificate that authenticates the origin of a public document. It is issued by the Secretary of State. This step is crucial for asserting your status as a sovereign individual on the international stage.",
    completed: false
  }
];

export const FILE_NUMBER_STEPS: ChecklistItem[] = [
  {
    title: "Step 1: Contact County Clerk or Registrar",
    description: "Contact the County Clerk or Registrar of Vital Records in the county or state where you were born.",
    completed: false,
  },
  {
    title: "Step 2: Request Registration/File Number",
    description: "Request the 'Registration Number' or 'File Number' associated with your Birth Certificate.",
    completed: false,
  },
  {
    title: "Step 3: Check Long-Form Certificate",
    description: "Note that this number may be listed on the long-form certificate, not the short form.",
    completed: false,
  },
];

export const CUSIP_STEPS: ChecklistItem[] = [
    {
        title: "Step 1: Search SEC EDGAR",
        description: "Search SEC EDGAR filings or bond lookup services for your name or trust.",
        completed: false,
    },
    {
        title: "Step 2: Request Assistance",
        description: "Request assistance from a financial institution's securities desk.",
        completed: false,
    },
    {
        title: "Step 3: Record Identifier",
        description: "Record the identifier for later affidavit use.",
        completed: false,
    },
];

export const FORM_GUIDES = {
    "DS-4194": {
        title: "DS-4194: Request for Copies of Your Passport Records",
        description: "This form is used to request copies of your passport records from the U.S. Department of State. It is a crucial step in discovering what information the government holds on you and in correcting any inaccuracies. You can download the form from the Department of State website. Fill it out completely and mail it to the address provided on the form."
    },
    "UCC-1": {
        title: "UCC-1: Financing Statement",
        description: "The UCC-1 Financing Statement is a form filed to 'perfect' a security interest in personal property. In the context of sovereign remedy, it is used to create a public record of your claim to your 'strawman' or legal fiction. This is a complex process and should be undertaken with a thorough understanding of the Uniform Commercial Code (UCC). It is recommended to study the UCC and consult with others who have successfully completed this process."
    },
    "CUSIP_Retrieval": {
        title: "CUSIP Retrieval Guide",
        description: "A CUSIP number is a unique identification number assigned to all stocks and registered bonds in the United States and Canada. To locate the CUSIP number associated with your strawman, you can search the SEC's EDGAR database for your name or trust. You can also request assistance from a financial institution's securities desk. Once you have the CUSIP number, you can use it in your affidavits and other legal documents.",
    },
    "Registration_Number": {
        title: "Registration Number Guide",
        description: "The registration number or file number is a unique number assigned to your birth certificate by the state. This number is often found on the long-form version of your birth certificate. If you do not have the long-form version, you can request it from the vital records office of the state where you were born. When you make the request, be sure to ask for the registration or file number to be included.",
    }
}

export const LEGAL_REFERENCES: LegalReference[] = [
    {
        title: "HJR-192 (1933)",
        description: "House Joint Resolution 192 is a public law passed in 1933 during the Great Depression. It suspended the gold standard and declared that all debts, public and private, could be paid in any legal tender. Some interpret this to mean that the U.S. government is bankrupt and that all debts are dischargeable.",
        url: "https://www.congress.gov/bill/73rd-congress/house-joint-resolution/192"
    },
    {
        title: "UCC 1-308 (formerly 1-207)",
        description: "This section of the Uniform Commercial Code allows a party to a contract to perform under protest, reserving their rights to dispute the contract later. It is often cited with the phrase 'All Rights Reserved' to indicate that one is not waiving any rights by performing an obligation.",
        url: "https://www.law.cornell.edu/ucc/1/1-308"
    },
    {
        title: "Black's Law Dictionary",
        description: "An essential tool for understanding legal terminology. Many words have a different meaning in a legal context than in common usage. It is recommended to have a copy of Black's Law Dictionary (4th edition is often preferred) to understand the true meaning of legal documents.",
        url: "https://thelawdictionary.org/"
    },
    {
        title: "The Declaration of Independence",
        description: "The founding document of the United States, which asserts the principle of individual rights and the right to revolution.",
        url: "https://www.archives.gov/founding-docs/declaration-transcript"
    },
    {
        title: "Articles of Confederation",
        description: "The first constitution of the United States, which established a weak central government and emphasized state sovereignty.",
        url: "https://www.archives.gov/milestone-documents/articles-of-confederation"
    },
    {
        title: "Magna Carta (1215)",
        description: "A foundational document of English law that limited the power of the king and established the principle that everyone is subject to the law.",
        url: "https://www.archives.gov/exhibits/featured-documents/magna-carta"
    }
];

export const MAINSTREAM_LEGAL_REFERENCES: LegalReference[] = [
    {
        title: "Federal Rules of Civil Procedure",
        description: "The Federal Rules of Civil Procedure (FRCP) govern civil proceedings in the United States district courts. Their purpose is 'to secure the just, speedy, and inexpensive determination of every action and proceeding.'",
        url: "https://www.uscourts.gov/rules-policies/current-rules-practice-procedure/federal-rules-civil-procedure"
    },
    {
        title: "Uniform Commercial Code (UCC)",
        description: "The Uniform Commercial Code (UCC) is a comprehensive set of laws governing all commercial transactions in the United States. It is not a federal law, but a uniformly adopted state law.",
        url: "https://www.law.cornell.edu/ucc"
    },
    {
        title: "Black's Law Dictionary",
        description: "An essential tool for understanding legal terminology. Many words have a different meaning in a legal context than in common usage. It is recommended to have a copy of Black's Law Dictionary to understand the true meaning of legal documents.",
        url: "https://thelawdictionary.org/"
    }
];

export const AFFIDAVIT_TEMPLATES: Record<AffidavitType, string> = {
    "Status Correction": `
        AFFIDAVIT OF STATUS CORRECTION

        I, [Your Name], a living soul on the land, hereby declare and affirm that I am not a 'person' as defined in any statute, code, or regulation.

        I am a natural born, free man/woman, and I am not a 'citizen' or 'resident' of the United States.

        I am not a 'taxpayer' and I am not subject to the jurisdiction of the Internal Revenue Service.

        I am not a 'driver' and I am not subject to the jurisdiction of the Department of Motor Vehicles.

        I am not a 'parent' and I am not subject to the jurisdiction of any family court.

        I am a sovereign, and I am not subject to the jurisdiction of any court, tribunal, or administrative agency.

        I make this affidavit of my own free will, and I am competent to testify to the matters stated herein.

        _________________________
        [Your Name]
    `,
    "Trust Declaration": `
        DECLARATION OF TRUST

        I, [Your Name], a living soul on the land, hereby declare and affirm that I am the sole beneficiary of the trust known as [Your Name] TRUST.

        The [Your Name] TRUST was created on [Date of Birth] by the United States of America, and is identified by the number [Your Social Security Number].

        The CUSIP number for this trust is [CUSIP Number].

        The File Number for this trust is [File Number].

        The [Your Name] TRUST is the owner of all property, real and personal, that is titled in the name of [Your Name].

        I am the sole beneficiary of the [Your Name] TRUST, and I am entitled to all of the benefits and proceeds of the [Your Name] TRUST.

        I make this declaration of trust of my own free will, and I am competent to testify to the matters stated herein.

        _________________________
        [Your Name]
    `,
    "Debt Discharge": `
            AFFIDAVIT OF DEBT DISCHARGE
    
            I, [Your Name], a living soul on the land, hereby declare and affirm that I am not a 'debtor' as defined in any statute, code, or regulation.
    
            I am a natural born, free man/woman, and I am not a 'borrower' or 'obligor'.
    
            I am not a 'taxpayer' and I am not subject to the jurisdiction of the Internal Revenue Service.
    
            I am not a 'driver' and I am not subject to the jurisdiction of the Department of Motor Vehicles.
    
            I am not a 'parent' and I am not subject to the jurisdiction of any family court.
    
            I am a sovereign, and I am not subject to the jurisdiction of any court, tribunal, or administrative agency.
    
            I make this affidavit of my own free will, and I am competent to testify to the matters stated herein.
    
            _________________________
            [Your Name]
        `,
        "Endorsement Allonge": `
            ENDORSEMENT ALLONGE
    
            This allonge is to be attached to and made a part of the promissory note dated [Date of Note] in the original principal amount of $[Amount] from [Maker's Name] to [Payee's Name].
    
            Pay to the order of [New Payee's Name].
    
            _________________________
            [Your Name]
        `,
        "Lineage Declaration": `
            DECLARATION OF LINEAGE
    
            I, [Your Name], a living soul on the land, hereby declare and affirm my lineage as a direct descendant of [Ancestor's Name], a free and sovereign man/woman.
    
            I am not a 'citizen' or 'resident' of the United States, but a sovereign individual, and I am not subject to the jurisdiction of any court, tribunal, or administrative agency.
    
            I make this declaration of my own free will, and I am competent to testify to the matters stated herein.
    
            _________________________
            [Your Name]
        `,
    "Accepted for Value": `
        ACCEPTED FOR VALUE AND RETURNED FOR SETTLEMENT

        To: [Presenter Name]

        Date: [Date]

        Re: Instrument Dated [Instrument Date], in the amount of $[Instrument Amount], Tracking Number [Tracking Number]

        I, [Your Name], a living soul on the land, hereby accept the above-referenced instrument for value, and return it for settlement and closure of the account.

        This acceptance is made without recourse to me, and all rights are reserved pursuant to UCC 1-308.

        This is a private, commercial transaction between the parties.

        _________________________
        [Your Name], Secured Party
    `
};

export const LETTER_TEMPLATES: Record<LetterType, string> = {
    "Vital Records Request": `
I request a certified long-form birth certificate for [Name, DOB], including the registration/file number, local file number, date registered, and registrar annotations. If any element is excluded, please provide the written policy or statute requiring exclusion and the appeal process. Kindly confirm the records custodian’s name.
`,
    "Denial Follow-up": `
Please provide the specific statutory or administrative authority for denying inclusion of the registration/file number, the decision-maker’s name/title, and the formal appeals channel. I request this determination in writing.
`,
    "EDGAR/CUSIP Inquiry": `
I am seeking CUSIP information associated with [Issuer/Trust name]. If this request is denied on privacy grounds, please cite the governing rule and provide the officer responsible for such determinations and the appeal procedure.
`,
    "UCC Filing Inquiry": `
If this UCC-1 is rejected or flagged, please identify the specific UCC provisions or state administrative rules relied upon, provide the written policy regarding collateral descriptions and personal identifiers, and the steps for supervisory review.
`,
    "Vital Records Specificity Demand": `
[Mailing Address]

VIA CERTIFIED MAIL RETURN RECEIPT REQUESTED

[Agency Name]
[Agency Address]

RE: DEMAND FOR COMPLETE ADMINISTRATIVE RECORD / NOTICE OF DEFICIENCY

Subject Record: [Name on Certificate]
Date of Birth: [Date of Birth]

Statutory Authority: [Statutory Authority];

Dear Registrar:

I am writing to formally request the issuance of a complete, photostatic copy of the original birth registration ("Long Form," "Vault Copy," or "Book Copy") for the subject individual identified above.

1. Right of Access
Pursuant to [Right of Access Statute], I am the [Relationship to Registrant] of the registrant and possess a statutory right to access and obtain copies of this vital record.

2. Notice of Deficiency in Standard Issuance
I am aware that your office typically issues a "Computerized Abstract" (Short Form) in response to standard requests. Notice is hereby given that such an abstract is insufficient. The abstract fails to contain mandatory data elements required by [Mandatory Data Statute], specifically:
The State File Number / Certificate Number.
The Local Registration Number.
The Date Filed with Local Registrar.

3. Preemption of Privacy/Commingling Defense
I anticipate your office may claim that the original source document contains confidential medical information (e.g., the mother's health history) and therefore cannot be released.
This defense is invalid under [Commingling/Redaction Statute]. If the original record contains confidential health data, you are required by law to redact/mask that specific portion and provide the remainder of the document, including all administrative headers, footers, marginal notes, registration numbers, and file stamps.

4. Demand for Production
Please verify the existence of the record and issue the redacted Source Image/Vault Copy within [Number of Days] days of receipt of this notice. Enclosed is payment in the amount of $[Amount] as prescribed by law.

Sincerely,
`,
    "UCC-1 Collateral Addendum": `
UCC-1 FINANCING STATEMENT ADDENDUM

DEBTOR: [DEBTOR Name]
SECURED PARTY: [SECURED PARTY Name]

COLLATERAL DESCRIPTION:
Pursuant to UCC § 9-108, this Financing Statement covers the following types and items of property:

1. Consumer Goods:
All goods used or bought for use primarily for personal, family, or household purposes, including but not limited to electronic devices, jewelry, artwork, and personal transport vehicles.
EXCLUSION: This description specifically excludes "household goods" as defined in 16 CFR § 444.1(i) (e.g., clothing, furniture, appliances, linens, china, wedding rings) to the extent that a non-possessory security interest in such goods is prohibited by the Federal Trade Commission Credit Practices Rule. This filing is strictly commercial in nature and complies with all federal consumer protection regulations.

2. Investment Property:
All securities accounts, security entitlements, and commodity contracts as defined in UCC § 9-102(a)(49). This includes all rights, title, and interest in any financial assets held by or for the benefit of the Debtor.

NOTICE TO FILING OFFICER:
This record is filed to perfect a security interest created by a consensual Commercial Security Agreement between the Debtor and Secured Party. The Debtor and Secured Party are distinct legal entities/capacities. This record is not intended for any improper purpose as defined in UCC § 9-516(b)(8). It does not target any public official or non-consenting third party.
`,
    "CUSIP Data Verification": `
CUSIP Global Services
c/o FactSet Research Systems Inc.
45 Glover Avenue
Norwalk, CT 06850

RE: Securities Description Inquiry / Instrument Verification

Target Identifier: [Target Identifier]

Reference Entity:

To the Data Integrity Unit:

I am acting as a private market participant conducting due diligence regarding the financial instrument identified by the alphanumerics listed above. I request a Securities Description Report to verify if this identifier corresponds to an active, matured, or refunded CUSIP, ISIN, or CINS assignment within your database.

Please provide the following data points pursuant to standard data transparency protocols:
Issuer Name: (e.g., State of)
Issue Description: (e.g., General Obligation Bond, Series)
Dated Date & Maturity Date.

If this identifier is not a valid CUSIP, please clarify if it corresponds to a Private Placement Number (PPN) or an internal control number used by the issuer. This request is for data verification purposes only and does not constitute a request for new number assignment.

Sincerely,
`,
    "FCRA 609 Dispute": `
[Your Name]
[Your Address]
[Your City, State, Zip Code]
[Your Social Security Number]
[Your Date of Birth]

[Date]

[Credit Bureau Name]
[Credit Bureau Address]

RE: Formal Request under FCRA § 609

To Whom It May Concern:

This letter is a formal request under my rights granted by the Fair Credit Reporting Act (FCRA), specifically 15 U.S.C. § 1681g, Section 609. I am demanding that you provide me with a copy of all information in your files concerning me.

I am requesting the following specific items:

1.  All information in your files that has been reported in my name or in any other name associated with my Social Security Number.
2.  The sources of all information in my file, including the names and addresses of the persons or companies that have reported information about me.
3.  A complete list of all persons or companies that have requested or received a copy of my credit report in the last two years.

Please provide a copy of the contract that bears my signature, which binds me to the alleged account with [Creditor Name], Account Number: [Account Number].

I am enclosing a copy of my driver's license and a recent utility bill as proof of my identity and address.

I expect a response within the 30-day time limit prescribed by law.

Sincerely,

[Your Name]
`
};