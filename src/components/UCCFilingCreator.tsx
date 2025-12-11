/*
### Anchor Definition
**Authoritative Source**: Uniform Commercial Code (UCC), Article 9
**Definition**: A UCC filing, or UCC-1 Financing Statement, is a legal notice filed with a state's secretary of state to publicly declare a creditor's security interest in a debtor's personal property, which has been pledged as collateral.

### Strategic Commentary
This component creates a UCC-1 Financing Statement, the primary instrument for perfecting a security interest under the UCC. By filing, the user places their claim on the public record, establishing priority over other creditors and rebutting any presumption of unencumbered assets. It is a foundational act of commercial self-defense.

### Ethos Integration
Archived as a sovereign act of public notice. This is a ceremonial act of claiming interest, ensuring remedy flows from the clear, codified rules of commerce.
*/
import React, { useState } from 'react';
import { Copy, FileCheck } from 'lucide-react';

const UCCFilingCreator: React.FC = () => {
  const [debtorName, setDebtorName] = useState('');
  const [securedPartyName, setSecuredPartyName] = useState('');
  const [collateralDescription, setCollateralDescription] = useState('');
  const [generatedFiling, setGeneratedFiling] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const filing = `
UCC-1 FINANCING STATEMENT
-------------------------

A. NAME & ADDRESS OF DEBTOR:
${debtorName}

B. NAME & ADDRESS OF SECURED PARTY:
${securedPartyName}

C. COLLATERAL DESCRIPTION:
${collateralDescription}

D. STATUTORY REFERENCES:
- UCC § 9-108: Sufficiency of Description
- UCC § 9-502: Requisites of Financing Statement
- UCC § 9-521: Uniform Form of Written Financing Statement

E. FILING OFFICE:
[Specify filing office, e.g., Secretary of State of [State]]
`;
    setGeneratedFiling(filing);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedFiling);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderGeneratedFiling = () => (
    <div className="mt-6 bg-gray-900 p-4 rounded-lg border border-gray-700">
      <h3 className="text-lg font-semibold mb-2 text-blue-400">Generated UCC-1 Filing</h3>
      <textarea
        readOnly
        value={generatedFiling}
        className="w-full h-64 bg-gray-800 text-gray-200 p-2 rounded border border-gray-600"
      />
      <div className="mt-2 flex justify-end">
        <button
          onClick={handleCopyToClipboard}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          {copied ? <FileCheck className="mr-2" /> : <Copy className="mr-2" />}
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </button>
      </div>
       <div className="mt-4 text-xs text-gray-500">
        <p>Provenance Anchors:</p>
        <p>Timestamp: {new Date().toISOString()}</p>
        <p>Hash: [Mock Hash: {generatedFiling.substring(0,20)}]</p>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200">
      <div className="mb-4">
        <label htmlFor="debtorName" className="block text-sm font-medium">Debtor's Name</label>
        <input
          type="text"
          id="debtorName"
          value={debtorName}
          onChange={(e) => setDebtorName(e.target.value)}
          className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="securedPartyName" className="block text-sm font-medium">Secured Party's Name</label>
        <input
          type="text"
          id="securedPartyName"
          value={securedPartyName}
          onChange={(e) => setSecuredPartyName(e.target.value)}
          className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="collateralDescription" className="block text-sm font-medium">Collateral Description</label>
        <textarea
          id="collateralDescription"
          value={collateralDescription}
          onChange={(e) => setCollateralDescription(e.target.value)}
          rows={5}
          className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        />
      </div>
      <button
        type="button"
        id="generate-ucc-1-button"
        onClick={handleGenerate}
        className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Generate UCC-1 Filing
      </button>

      {generatedFiling && renderGeneratedFiling()}
    </div>
  );
};

export default UCCFilingCreator;
