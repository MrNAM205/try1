import React, { useContext, useState } from 'react';
import Checklist from './Checklist';
import { AppContext } from '../context/AppContext';
import { ChevronDown } from 'lucide-react';

const HiddenIdentifiers: React.FC = () => {
    const { fileNumberChecklist, updateFileNumberChecklist, cusipChecklist, updateCusipChecklist } = useContext(AppContext);
    const [openAccordion, setOpenAccordion] = useState<string | null>(null);

    const toggleAccordion = (id: string) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };


    return (
        <div>
            <h2 className="text-xl font-bold mb-2">Hidden Identifiers</h2>
            <p className="mb-4">You now uncover the hidden registration of your estate…</p>
            <div className="border rounded-md">
                <div
                    className="flex justify-between items-center p-4 cursor-pointer"
                    onClick={() => toggleAccordion('file-number')}
                >
                    <h3 className="font-bold">File/Registration Number</h3>
                    <ChevronDown className={`transform transition-transform ${openAccordion === 'file-number' ? 'rotate-180' : ''}`} />
                </div>
                {openAccordion === 'file-number' && (
                    <div className="p-4 border-t">
                        <Checklist checklist={fileNumberChecklist} onCheckboxChange={updateFileNumberChecklist} />
                    </div>
                )}
            </div>
            <div className="border rounded-md mt-2">
                <div
                    className="flex justify-between items-center p-4 cursor-pointer"
                    onClick={() => toggleAccordion('cusip')}
                >
                    <h3 className="font-bold">CUSIP</h3>
                    <ChevronDown className={`transform transition-transform ${openAccordion === 'cusip' ? 'rotate-180' : ''}`} />
                </div>
                {openAccordion === 'cusip' && (
                    <div className="p-4 border-t">
                        <Checklist checklist={cusipChecklist} onCheckboxChange={updateCusipChecklist} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default HiddenIdentifiers;
