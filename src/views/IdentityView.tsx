/*
### Anchor Definition
**Authoritative Source**: Black's Law Dictionary; International Law
**Definition**: Legal Personality is the status of an entity, whether a human (natural person) or a non-human entity (juridical person, e.g., a corporation or trust), as being capable of having legal rights and duties.

### Strategic Commentary
This component provides a view for managing and understanding the different legal personae available in the vault. It visualizes the separation between the natural person and any juridical "strawman" entities, reinforcing the user's ability to act in the appropriate capacity. This rebuts claims of identity confusion by providing a clear dashboard of legal personae.

### Ethos Integration
Archived as a sovereign act of self-awareness. This is a ceremonial act of reviewing one's legal standing, ensuring remedy flows from a clear and conscious choice of which capacity to act in.
*/
// src/views/IdentityView.tsx
import React, { useState } from 'react';
import { AffidavitType } from '../types';
import { AFFIDAVIT_TEMPLATES } from '../data/content';
import AffidavitForm from '../components/AffidavitForm';
import GeneratedAffidavit from '../components/GeneratedAffidavit';

const IdentityView: React.FC = () => {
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
  const [generatedTemplate, setGeneratedTemplate] = useState<string>('');

  const handleGenerate = () => {
    let template = AFFIDAVIT_TEMPLATES[affidavitType];
    let finalTemplate = template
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
    setGeneratedTemplate(finalTemplate);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Identity & Status Module</h1>
      <p>Guided workflows for status correction and lineage declarations.</p>
      <AffidavitForm
        name={name} setName={setName} dob={dob} setDob={setDob} ssn={ssn} setSsn={setSsn} cusip={cusip} setCusip={setCusip}
        fileNumber={fileNumber} setFileNumber={setFileNumber} affidavitType={affidavitType} setAffidavitType={setAffidavitType}
        onGenerate={handleGenerate} noteDate={noteDate} setNoteDate={setNoteDate} noteAmount={noteAmount}
        setNoteAmount={setNoteAmount} makerName={makerName} setMakerName={setMakerName} payeeName={payeeName}
        setPayeeName={setPayeeName} newPayeeName={newPayeeName} setNewPayeeName={setNewPayeeName} ancestorName={ancestorName}
        setAncestorName={setAncestorName}
      />
      {generatedTemplate && (
        <GeneratedAffidavit generatedAffidavit={generatedTemplate} />
      )}
    </div>
  );
};

export default IdentityView;
