/*
### Anchor Definition
**Authoritative Source**: U.S. Constitution (Due Process Clauses); Black's Law Dictionary
**Definition**: Legal Notice is a formal notification required by law or contract that informs a party of a fact, demand, or legal proceeding, thereby providing them an opportunity to respond. It is a cornerstone of the due process right to be heard.

### Strategic Commentary
This component generates dynamic, formal correspondence intended to serve as legal notice. By structuring user input into a recognized format for notice, it ensures that communications carry evidentiary weight and satisfy procedural requirements, rebutting claims that a party was not properly informed.

### Ethos Integration
Archived as a sovereign act of proclamation. This is a ceremonial act of putting all parties on notice, ensuring remedy flows from clear, formal, and recorded communication.
*/
import React from 'react';
import { LetterType } from '../types';

// Define a type for all possible placeholder values
export type TemplatePlaceholders = {
    mailingAddress?: string;
    agencyName?: string;
    agencyAddress?: string;
    nameOnCertificate?: string;
    dateOfBirth?: string;
    statutoryAuthority?: string;
    rightOfAccessStatute?: string;
    relationshipToRegistrant?: string;
    mandatoryDataStatute?: string;
    comminglingRedactionStatute?: string;
    numberOfDays?: string;
    amount?: string;
    debtorName?: string;
    securedPartyName?: string;
    targetIdentifier?: string;
    // Add other simple placeholders from older templates
    name?: string;
    dob?: string;
    issuerTrustName?: string;
};

interface DynamicLetterFormProps {
    letterType: LetterType;
    placeholders: TemplatePlaceholders;
    setPlaceholders: (placeholders: TemplatePlaceholders) => void;
    onGenerate: () => void;
}

// Helper component for text inputs
const InputField: React.FC<{ name: keyof TemplatePlaceholders, label: string, value: string | undefined, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, type?: string, placeholder?: string }> = 
({ name, label, value, onChange, type = 'text', placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        <input
            type={type}
            id={name}
            name={name}
            value={value || ''}
            onChange={onChange}
            placeholder={placeholder || `Enter ${label}`}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        />
    </div>
);

// Helper component for textareas
const TextareaField: React.FC<{ name: keyof TemplatePlaceholders, label: string, value: string | undefined, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, placeholder?: string }> = 
({ name, label, value, onChange, placeholder }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        <textarea
            id={name}
            name={name}
            value={value || ''}
            onChange={onChange}
            rows={3}
            placeholder={placeholder || `Enter ${label}`}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        ></textarea>
    </div>
);


const DynamicLetterForm: React.FC<DynamicLetterFormProps> = ({
    letterType,
    placeholders,
    setPlaceholders,
    onGenerate,
}) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setPlaceholders({ ...placeholders, [name]: value });
    };

    const renderFormFields = () => {
        switch (letterType) {
            case 'Vital Records Specificity Demand':
                return (
                    <div className="space-y-4">
                        <TextareaField name="mailingAddress" label="Your Mailing Address" value={placeholders.mailingAddress} onChange={handleInputChange} />
                        <InputField name="agencyName" label="Agency Name" value={placeholders.agencyName} onChange={handleInputChange} />
                        <TextareaField name="agencyAddress" label="Agency Address" value={placeholders.agencyAddress} onChange={handleInputChange} />
                        <InputField name="nameOnCertificate" label="Name on Certificate" value={placeholders.nameOnCertificate} onChange={handleInputChange} />
                        <InputField name="dateOfBirth" label="Date of Birth" value={placeholders.dateOfBirth} onChange={handleInputChange} type="date" />
                        <InputField name="statutoryAuthority" label="Statutory Authority for Request" value={placeholders.statutoryAuthority} onChange={handleInputChange} />
                        <InputField name="rightOfAccessStatute" label="Right of Access Statute" value={placeholders.rightOfAccessStatute} onChange={handleInputChange} />
                        <InputField name="relationshipToRegistrant" label="Relationship to Registrant" value={placeholders.relationshipToRegistrant} onChange={handleInputChange} />
                        <InputField name="mandatoryDataStatute" label="Mandatory Data Statute" value={placeholders.mandatoryDataStatute} onChange={handleInputChange} />
                        <InputField name="comminglingRedactionStatute" label="Commingling/Redaction Statute" value={placeholders.comminglingRedactionStatute} onChange={handleInputChange} />
                        <InputField name="numberOfDays" label="Number of Days for Response" value={placeholders.numberOfDays} onChange={handleInputChange} type="number" />
                        <InputField name="amount" label="Enclosed Payment Amount ($)" value={placeholders.amount} onChange={handleInputChange} type="number" />
                    </div>
                );
            case 'UCC-1 Collateral Addendum':
                return (
                    <div className="space-y-4">
                        <InputField name="debtorName" label="DEBTOR Name" value={placeholders.debtorName} onChange={handleInputChange} />
                        <InputField name="securedPartyName" label="SECURED PARTY Name" value={placeholders.securedPartyName} onChange={handleInputChange} />
                    </div>
                );
            case 'CUSIP Data Verification':
                 return (
                    <div className="space-y-4">
                        <InputField name="targetIdentifier" label="Target Identifier (CUSIP, ISIN, etc.)" value={placeholders.targetIdentifier} onChange={handleInputChange} />
                    </div>
                );
            case 'Vital Records Request':
                return (
                     <div className="space-y-4">
                        <InputField name="name" label="Name" value={placeholders.name} onChange={handleInputChange} />
                        <InputField name="dob" label="Date of Birth" value={placeholders.dob} onChange={handleInputChange} type="date" />
                    </div>
                );
            case 'EDGAR/CUSIP Inquiry':
                return (
                    <div className="space-y-4">
                        <InputField name="issuerTrustName" label="Issuer/Trust Name" value={placeholders.issuerTrustName} onChange={handleInputChange} />
                    </div>
                );
            default:
                return <p>This letter type does not require any inputs.</p>;
        }
    };

    return (
        <div>
            <div className="space-y-4">
                {renderFormFields()}
            </div>

            <button
                type="button"
                onClick={onGenerate}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 mt-6"
            >
                Generate Template
            </button>
        </div>
    );
};

export default DynamicLetterForm;
