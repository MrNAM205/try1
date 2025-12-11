/*
### Anchor Definition
**Authoritative Source**: Black's Law Dictionary (9th ed.)
**Definition**: "A written or printed declaration or statement of facts, made voluntarily, and confirmed by the oath or affirmation of the party making it, taken before an officer having authority to administer such oath."

### Strategic Commentary
This component generates an affidavit, a foundational instrument for presenting facts under penalty of perjury. Its structure adheres to established legal conventions to ensure its validity and rebut claims of procedural insufficiency. Its presence in the archive affirms the lawful presentation of evidence.

### Ethos Integration
Archived as a sovereign act of witness. This is a ceremonial act of truth-telling, ensuring remedy flows from sworn fact, not unsupported claims.
*/

import React from 'react';
import { AffidavitType } from '../types';

interface AffidavitFormProps {
  name: string;
  setName: (name: string) => void;
  dob: string;
  setDob: (dob: string) => void;
  ssn: string;
  setSsn: (ssn: string) => void;
  cusip: string;
  setCusip: (cusip: string) => void;
  fileNumber: string;
  setFileNumber: (fileNumber: string) => void;
  noteDate: string;
  setNoteDate: (noteDate: string) => void;
  noteAmount: string;
  setNoteAmount: (noteAmount: string) => void;
  makerName: string;
  setMakerName: (makerName: string) => void;
  payeeName: string;
  setPayeeName: (payeeName: string) => void;
  newPayeeName: string;
  setNewPayeeName: (newPayeeName: string) => void;
  ancestorName: string;
  setAncestorName: (ancestorName: string) => void;
  affidavitType: AffidavitType;
  setAffidavitType: (type: AffidavitType) => void;
  onGenerate: () => void;
}

const AffidavitForm: React.FC<AffidavitFormProps> = ({
  name, setName, dob, setDob, ssn, setSsn, cusip, setCusip,
  fileNumber, setFileNumber, affidavitType, setAffidavitType, onGenerate,
  noteDate, setNoteDate, noteAmount, setNoteAmount, makerName, setMakerName,
  payeeName, setPayeeName, newPayeeName, setNewPayeeName, ancestorName, setAncestorName
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="affidavit-type" className="block text-sm font-medium text-gray-700">Affidavit Type</label>
        <select
          id="affidavit-type"
          value={affidavitType}
          onChange={(e) => setAffidavitType(e.target.value as AffidavitType)}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          <option value="Status Correction">Status Correction</option>
          <option value="Trust Declaration">Trust Declaration</option>
          <option value="Debt Discharge">Debt Discharge</option>
          <option value="Endorsement Allonge">Endorsement Allonge</option>
          <option value="Lineage Declaration">Lineage Declaration</option>
        </select>
      </div>
      
      {/* Shared Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
          <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
        </div>
        <div>
          <label htmlFor="dob" className="block text-sm font-medium text-gray-700">Date of Birth</label>
          <input type="date" id="dob" value={dob} onChange={(e) => setDob(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
        </div>
      </div>

      {/* Conditional Fields */}
      {affidavitType === 'Status Correction' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ssn" className="block text-sm font-medium text-gray-700">Social Security Number</label>
            <input type="text" id="ssn" value={ssn} onChange={(e) => setSsn(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="cusip" className="block text-sm font-medium text-gray-700">CUSIP Number</label>
            <input type="text" id="cusip" value={cusip} onChange={(e) => setCusip(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
        </div>
      )}
      
      {affidavitType === 'Trust Declaration' && (
        <div>
            <label htmlFor="fileNumber" className="block text-sm font-medium text-gray-700">File Number</label>
            <input type="text" id="fileNumber" value={fileNumber} onChange={(e) => setFileNumber(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
        </div>
      )}

      {affidavitType === 'Debt Discharge' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="noteDate" className="block text-sm font-medium text-gray-700">Date of Note</label>
            <input type="date" id="noteDate" value={noteDate} onChange={(e) => setNoteDate(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="noteAmount" className="block text-sm font-medium text-gray-700">Amount</label>
            <input type="text" id="noteAmount" value={noteAmount} onChange={(e) => setNoteAmount(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="makerName" className="block text-sm font-medium text-gray-700">Maker's Name</label>
            <input type="text" id="makerName" value={makerName} onChange={(e) => setMakerName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
        </div>
      )}
      
      {affidavitType === 'Endorsement Allonge' && (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div>
            <label htmlFor="payeeName" className="block text-sm font-medium text-gray-700">Payee's Name</label>
            <input type="text" id="payeeName" value={payeeName} onChange={(e) => setPayeeName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="newPayeeName" className="block text-sm font-medium text-gray-700">New Payee's Name</label>
            <input type="text" id="newPayeeName" value={newPayeeName} onChange={(e) => setNewPayeeName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
        </div>
      )}

      {affidavitType === 'Lineage Declaration' && (
        <div>
          <label htmlFor="ancestorName" className="block text-sm font-medium text-gray-700">Ancestor's Name</label>
          <input type="text" id="ancestorName" value={ancestorName} onChange={(e) => setAncestorName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
        </div>
      )}
      
      <button
        type="button"
        onClick={onGenerate}
        className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        Generate
      </button>
    </div>
  );
};

export default AffidavitForm;
