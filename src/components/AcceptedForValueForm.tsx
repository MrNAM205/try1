/*
### Anchor Definition
**Authoritative Source**: Uniform Commercial Code (U.C.C.) § 3-303
**Definition**: The "Accepted for Value" (A4V) doctrine is a principle of commercial law whereby an individual accepts a negotiable instrument with a qualified endorsement, thereby recognizing the instrument's value and becoming a "holder in due course" with the right to enforce it.

### Strategic Commentary
This component facilitates the "Accepted for Value" process, a core remedy within commercial law for settling public debts. By creating a formal acceptance, the user transforms a liability into a negotiable instrument, rebutting claims of non-payment by asserting a superior claim as the holder in due course.

### Ethos Integration
Archived as a sovereign act of commercial settlement. This is a ceremonial act of balancing accounts, ensuring remedy flows from the established principles of commerce and equity.
*/
import React, { useState } from 'react';
import { AFFIDAVIT_TEMPLATES } from '../data/content';
import { Copy, FileCheck, PlusCircle } from 'lucide-react';
import ClauseGeneratorModal from './ClauseGeneratorModal';
import ExportBundle from './ExportBundle';

const AcceptedForValueForm: React.FC = () => {
  const [presenterName, setPresenterName] = useState('');
  const [yourName, setYourName] = useState('');
  const [instrumentDate, setInstrumentDate] = useState('');
  const [instrumentAmount, setInstrumentAmount] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [customClauses, setCustomClauses] = useState<string[]>([]);
  const [generatedFiling, setGeneratedFiling] = useState('');
  const [copied, setCopied] = useState(false);
  const [showClauseGenerator, setShowClauseGenerator] = useState(false);

  const handleGenerate = () => {
    let template = AFFIDAVIT_TEMPLATES["Accepted for Value"];
    let filing = template
      .replace(/\[Presenter Name\]/g, presenterName)
      .replace(/\[Date\]/g, new Date().toLocaleDateString())
      .replace(/\[Instrument Date\]/g, instrumentDate)
      .replace(/\[Instrument Amount\]/g, instrumentAmount)
      .replace(/\[Tracking Number\]/g, trackingNumber)
      .replace(/\[Your Name\]/g, yourName);

    if (customClauses.length > 0) {
      const clausesText = customClauses.join('\n\n');
      filing = filing.replace(
        'This is a private, commercial transaction between the parties.',
        `This is a private, commercial transaction between the parties.\n\n${clausesText}`
      );
    }

    setGeneratedFiling(filing);
  };

  const handleClauseGenerated = (clause: string) => {
    setCustomClauses(prev => [...prev, clause]);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedFiling);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderGeneratedFiling = () => (
    <div className="mt-6 bg-gray-900 p-4 rounded-lg border border-gray-700">
      <h3 className="text-lg font-semibold mb-2 text-blue-400">Generated A4V Document</h3>
      <textarea
        readOnly
        value={generatedFiling}
        className="w-full h-64 bg-gray-800 text-gray-200 p-2 rounded border border-gray-600"
      />
      <div className="mt-2 flex justify-end gap-2">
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
      <ExportBundle documentText={generatedFiling} documentName="A4V_Document.txt" />
    </div>
  );

  return (
    <>
      <ClauseGeneratorModal 
        show={showClauseGenerator}
        onClose={() => setShowClauseGenerator(false)}
        onClauseGenerated={handleClauseGenerated}
      />
      <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200">
        <h2 className="text-2xl font-bold mb-4 text-blue-400">Accepted for Value (A4V)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="yourName" className="block text-sm font-medium">Your Name (Secured Party)</label>
            <input type="text" id="yourName" value={yourName} onChange={(e) => setYourName(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="presenterName" className="block text-sm font-medium">Presenter's Name (e.g., Utility Company)</label>
            <input type="text" id="presenterName" value={presenterName} onChange={(e) => setPresenterName(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="instrumentDate" className="block text-sm font-medium">Instrument Date (e.g., Bill Date)</label>
            <input type="date" id="instrumentDate" value={instrumentDate} onChange={(e) => setInstrumentDate(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="instrumentAmount" className="block text-sm font-medium">Instrument Amount</label>
            <input type="text" id="instrumentAmount" value={instrumentAmount} onChange={(e) => setInstrumentAmount(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="trackingNumber" className="block text-sm font-medium">Tracking / Account Number</label>
            <input type="text" id="trackingNumber" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
        </div>
        
        <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-300 mb-2">Custom Clauses</h3>
            {customClauses.map((clause, index) => (
                <p key={index} className="text-sm text-gray-400 bg-gray-700 p-2 rounded mb-2 font-mono">{clause}</p>
            ))}
            <button
                type="button"
                onClick={() => setShowClauseGenerator(true)}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-dashed border-gray-500 text-sm font-medium rounded-md shadow-sm text-gray-300 hover:bg-gray-700"
            >
                <PlusCircle className="mr-2" />
                Add Custom Clause with AI
            </button>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          className="mt-6 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Generate A4V Document
        </button>

        {generatedFiling && renderGeneratedFiling()}
      </div>
    </>
  );
};

export default AcceptedForValueForm;
