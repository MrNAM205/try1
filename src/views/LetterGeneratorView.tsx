import React, { useState } from 'react';
import { AFFIDAVIT_TEMPLATES, LETTER_TEMPLATES } from '../data/content';
import { AffidavitType, LetterType } from '../types';
import AffidavitForm from '../components/AffidavitForm';
import GeneratedAffidavit from '../components/GeneratedAffidavit';
import FCRA609LetterForm from '../components/FCRA609LetterForm';
import DynamicLetterForm, { TemplatePlaceholders } from '../components/DynamicLetterForm';

const LetterGeneratorView: React.FC = () => {
  const [templateMode, setTemplateMode] = useState<'Affidavit' | 'Letter'>('Affidavit');
  
  // State for Affidavits
  const [affidavitType, setAffidavitType] = useState<AffidavitType>('Status Correction');
  const [name, setName] = useState<string>('');
  const [dob, setDob] = useState<string>('');
  const [ssn, setSsn] = useState<string>('');
  const [cusip, setCusip] = useState<string>('');
  const [fileNumber, setFileNumber] = useState<string>('');
  const [noteDate, setNoteDate] = useState<string>('');
  const [noteAmount, setNoteAmount] = useState<string>('');
  const [makerName, setMakerName] = useState<string>('');
  const [payeeName, setPayeeName] = useState<string>('');
  const [newPayeeName, setNewPayeeName] = useState<string>('');
  const [ancestorName, setAncestorName] = useState<string>('');

  // State for Letters
  const [letterType, setLetterType] = useState<LetterType>('Vital Records Request');
  const [placeholders, setPlaceholders] = useState<TemplatePlaceholders>({});

  const [generatedTemplate, setGeneratedTemplate] = useState<string>('');

  const handleGenerate = () => {
    let template: string;
    let finalTemplate: string;

    if (templateMode === 'Affidavit') {
      template = AFFIDAVIT_TEMPLATES[affidavitType];
      // This is brittle, should be refactored later
      finalTemplate = template
        .replace(/\[Your Name\]/g, name)
        .replace(/\[Date of Birth\]/g, dob)
        .replace(/\[Your Social Security Number\]/g, ssn)
        .replace(/\[CUSIP Number\]/g, cusip)
        .replace(/\[File Number\]/g, fileNumber)
        .replace(/\[Date of Note\]/g, noteDate)
        .replace(/\[Amount\]/g, noteAmount)
        .replace(/\[Maker's Name\]/g, makerName)
        .replace(/\[Payee's Name\]/g, payeeName)
        .replace(/\[New Payee's Name\]/g, newPayeeName)
        .replace(/\[Ancestor's Name\]/g, ancestorName);
    } else {
      template = LETTER_TEMPLATES[letterType];
      finalTemplate = Object.entries(placeholders).reduce((acc, [key, value]) => {
          // Simple mapping for now, can be made more robust
          const placeholderRegex = new RegExp(`\\[${key}\\]`, 'gi');
          return acc.replace(placeholderRegex, value || '');
      }, template);

      // Manual handling for combined placeholders or different names
      finalTemplate = finalTemplate.replace(/\[Name, DOB\]/g, `${placeholders.name || ''}, ${placeholders.dob || ''}`);
      finalTemplate = finalTemplate.replace(/\[DEBTOR Name\]/g, placeholders.debtorName || '');
      finalTemplate = finalTemplate.replace(/\[SECURED PARTY Name\]/g, placeholders.securedPartyName || '');
    }
    
    setGeneratedTemplate(finalTemplate);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Document Generator</h1>
      <div className="flex mb-4 border-b">
        <button
          className={`px-4 py-2 -mb-px rounded-t-lg ${templateMode === 'Affidavit' ? 'border-b-2 border-blue-500 font-semibold' : 'text-gray-500'}`}
          onClick={() => setTemplateMode('Affidavit')}
        >
          Affidavits
        </button>
        <button
          className={`px-4 py-2 -mb-px rounded-t-lg ${templateMode === 'Letter' ? 'border-b-2 border-blue-500 font-semibold' : 'text-gray-500'}`}
          onClick={() => setTemplateMode('Letter')}
        >
          Letters & Templates
        </button>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        {templateMode === 'Affidavit' ? (
          <AffidavitForm
            name={name} setName={setName} dob={dob} setDob={setDob} ssn={ssn} setSsn={setSsn} cusip={cusip} setCusip={setCusip}
            fileNumber={fileNumber} setFileNumber={setFileNumber} affidavitType={affidavitType} setAffidavitType={setAffidavitType}
            onGenerate={handleGenerate} noteDate={noteDate} setNoteDate={setNoteDate} noteAmount={noteAmount}
            setNoteAmount={setNoteAmount} makerName={makerName} setMakerName={setMakerName} payeeName={payeeName}
            setPayeeName={setPayeeName} newPayeeName={newPayeeName} setNewPayeeName={setNewPayeeName} ancestorName={ancestorName}
            setAncestorName={setAncestorName}
          />
        ) : (
          <div>
            <div className="mb-4">
                <label htmlFor="letter-type" className="block text-sm font-medium text-gray-700">Template Type</label>
                <select
                  id="letter-type"
                  value={letterType}
                  onChange={(e) => setLetterType(e.target.value as LetterType)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                >
                  {Object.keys(LETTER_TEMPLATES).map(key => (
                      <option key={key} value={key}>{key}</option>
                  ))}
                </select>
            </div>
            {letterType === 'FCRA 609 Dispute' ? (
              <FCRA609LetterForm />
            ) : (
              <DynamicLetterForm
                  letterType={letterType}
                  placeholders={placeholders}
                  setPlaceholders={setPlaceholders}
                  onGenerate={handleGenerate}
              />
            )}
          </div>
        )}
      </div>
      {generatedTemplate && (
        <GeneratedAffidavit generatedAffidavit={generatedTemplate} />
      )}
    </div>
  );
};

export default LetterGeneratorView;
