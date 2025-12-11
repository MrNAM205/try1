/*
### Anchor Definition
**Authoritative Source**: Fair Credit Reporting Act (FCRA), 15 U.S.C. § 1681g (Section 609)
**Definition**: Section 609 of the FCRA requires consumer reporting agencies, upon request, to disclose all information in a consumer's file, including the sources of that information. A "609 letter" is a consumer's formal request for this disclosure.

### Strategic Commentary
This component generates a formal request under FCRA Section 609, demanding full disclosure of the sources of information on a credit report. It is a foundational tool for credit report auditing, forcing agencies to either verify information or remove it. This challenges the presumption of accuracy and shifts the burden of proof to the reporting agency.

### Ethos Integration
Archived as a sovereign act of financial audit. This is a ceremonial demand for transparency, ensuring remedy flows from holding data furnishers accountable to federal law.
*/
import React, { useState } from 'react';
import { LETTER_TEMPLATES } from '../data/content';
import { Copy, FileCheck } from 'lucide-react';

const FCRA609LetterForm: React.FC = () => {
  const [yourName, setYourName] = useState('');
  const [yourAddress, setYourAddress] = useState('');
  const [yourCityStateZip, setYourCityStateZip] = useState('');
  const [yourSsn, setYourSsn] = useState('');
  const [yourDob, setYourDob] = useState('');
  const [bureauName, setBureauName] = useState('');
  const [bureauAddress, setBureauAddress] = useState('');
  const [creditorName, setCreditorName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    let template = LETTER_TEMPLATES["FCRA 609 Dispute"];
    const letter = template
      .replace(/\[Your Name\]/g, yourName)
      .replace(/\[Your Address\]/g, yourAddress)
      .replace(/\[Your City, State, Zip Code\]/g, yourCityStateZip)
      .replace(/\[Your Social Security Number\]/g, yourSsn)
      .replace(/\[Your Date of Birth\]/g, yourDob)
      .replace(/\[Date\]/g, new Date().toLocaleDateString())
      .replace(/\[Credit Bureau Name\]/g, bureauName)
      .replace(/\[Credit Bureau Address\]/g, bureauAddress)
      .replace(/\[Creditor Name\]/g, creditorName)
      .replace(/\[Account Number\]/g, accountNumber);
    setGeneratedLetter(letter);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderGeneratedLetter = () => (
    <div className="mt-6 bg-gray-900 p-4 rounded-lg border border-gray-700">
      <h3 className="text-lg font-semibold mb-2 text-blue-400">Generated FCRA 609 Letter</h3>
      <textarea
        readOnly
        value={generatedLetter}
        className="w-full h-96 bg-gray-800 text-gray-200 p-2 rounded border border-gray-600"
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
    </div>
  );

  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-blue-400">FCRA § 609 Dispute Letter Generator</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
            <h3 className="text-lg font-medium text-gray-300 mb-2">Your Information</h3>
        </div>
        <div>
          <label htmlFor="yourName" className="block text-sm font-medium">Your Full Name</label>
          <input type="text" id="yourName" value={yourName} onChange={(e) => setYourName(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="yourAddress" className="block text-sm font-medium">Street Address</label>
          <input type="text" id="yourAddress" value={yourAddress} onChange={(e) => setYourAddress(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="yourCityStateZip" className="block text-sm font-medium">City, State, Zip</label>
          <input type="text" id="yourCityStateZip" value={yourCityStateZip} onChange={(e) => setYourCityStateZip(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="yourSsn" className="block text-sm font-medium">Social Security Number</label>
          <input type="text" id="yourSsn" value={yourSsn} onChange={(e) => setYourSsn(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="yourDob" className="block text-sm font-medium">Date of Birth</label>
          <input type="date" id="yourDob" value={yourDob} onChange={(e) => setYourDob(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div className="md:col-span-2 mt-4">
            <h3 className="text-lg font-medium text-gray-300 mb-2">Credit Bureau & Disputed Account</h3>
        </div>
        <div>
          <label htmlFor="bureauName" className="block text-sm font-medium">Credit Bureau Name</label>
          <input type="text" id="bureauName" value={bureauName} onChange={(e) => setBureauName(e.target.value)} placeholder="e.g., Experian, Equifax, TransUnion" className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="bureauAddress" className="block text-sm font-medium">Credit Bureau Address</label>
          <input type="text" id="bureauAddress" value={bureauAddress} onChange={(e) => setBureauAddress(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-.sm" />
        </div>
        <div>
          <label htmlFor="creditorName" className="block text-sm font-medium">Original Creditor Name</label>
          <input type="text" id="creditorName" value={creditorName} onChange={(e) => setCreditorName(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="accountNumber" className="block text-sm font-medium">Account Number</label>
          <input type="text" id="accountNumber" value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
        </div>
      </div>
      <button
        type="button"
        onClick={handleGenerate}
        className="mt-6 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Generate FCRA 609 Letter
      </button>

      {generatedLetter && renderGeneratedLetter()}
    </div>
  );
};

export default FCRA609LetterForm;
