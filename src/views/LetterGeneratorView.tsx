import React, { useState } from 'react';
import { AFFIDAVIT_TEMPLATES } from '../data/content';
import { AffidavitType } from '../types';
import AffidavitForm from '../components/AffidavitForm';
import GeneratedAffidavit from '../components/GeneratedAffidavit';

const LetterGeneratorView: React.FC = () => {
  const [affidavitType, setAffidavitType] = useState<AffidavitType>('Status Correction');
  const [generatedAffidavit, setGeneratedAffidavit] = useState<string>('');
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


  const handleGenerate = () => {
    let template = AFFIDAVIT_TEMPLATES[affidavitType];
    // This is where the encryption/masking of sensitive data should happen.
    // For now, we will just replace the placeholders.
    template = template.replace(/\[Your Name\]/g, name);
    template = template.replace(/\[Date of Birth\]/g, dob);
    template = template.replace(/\[Your Social Security Number\]/g, ssn);
    template = template.replace(/\[CUSIP Number\]/g, cusip);
    template = template.replace(/\[File Number\]/g, fileNumber);
    template = template.replace(/\[Date of Note\]/g, noteDate);
    template = template.replace(/\[Amount\]/g, noteAmount);
    template = template.replace(/\[Maker's Name\]/g, makerName);
    template = template.replace(/\[Payee's Name\]/g, payeeName);
    template = template.replace(/\[New Payee's Name\]/g, newPayeeName);
    template = template.replace(/\[Ancestor's Name\]/g, ancestorName);
    setGeneratedAffidavit(template);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Letter Generator</h1>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <AffidavitForm
            name={name}
            setName={setName}
            dob={dob}
            setDob={setDob}
            ssn={ssn}
            setSsn={setSsn}
            cusip={cusip}
            setCusip={setCusip}
            fileNumber={fileNumber}
            setFileNumber={setFileNumber}
            affidavitType={affidavitType}
            setAffidavitType={setAffidavitType}
            onGenerate={handleGenerate}
            noteDate={noteDate}
            setNoteDate={setNoteDate}
            noteAmount={noteAmount}
            setNoteAmount={setNoteAmount}
            makerName={makerName}
            setMakerName={setMakerName}
            payeeName={payeeName}
            setPayeeName={setPayeeName}
            newPayeeName={newPayeeName}
            setNewPayeeName={setNewPayeeName}
            ancestorName={ancestorName}
            setAncestorName={setAncestorName}
        />
      </div>
      {generatedAffidavit && (
        <GeneratedAffidavit generatedAffidavit={generatedAffidavit} />
      )}
    </div>
  );
};

export default LetterGeneratorView;
