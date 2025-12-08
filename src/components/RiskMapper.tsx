import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface Risk {
  title: string;
  description: string;
  mitigation: string;
}

const RISKS: Risk[] = [
  {
    title: 'UCC-1 Filing Rejection',
    description: 'Filing offices may reject non-standard UCC-1 forms, especially those that name a public entity as a debtor without a clear commercial transaction.',
    mitigation: 'Ensure the filing is tied to a legitimate commercial security agreement. Use standard forms and clearly define the debtor and secured party relationship.',
  },
  {
    title: 'Affidavit of Status Ignored',
    description: 'Courts and government agencies will almost certainly ignore an "Affidavit of Status" and continue to treat you as a U.S. citizen subject to their jurisdiction.',
    mitigation: 'Understand that this is a common outcome. These documents are often used to build a personal record of protest rather than to achieve an immediate change in legal status.',
  },
  {
    title: 'A4V Tender Rejection',
    description: 'Financial institutions will not process an "Accepted for Value" tender against a bill or debt. They will treat it as a non-payment, which can lead to collection actions and damage to your credit.',
    mitigation: 'Be prepared for rejection and potential collection activities. This strategy is not recognized in mainstream finance or law.',
  },
];

const RiskMapper: React.FC = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200">
      <h2 className="text-xl font-bold mb-4 flex items-center"><AlertTriangle className="mr-2 text-yellow-400" /> Risk Mapper</h2>
      <p className="mb-4 text-sm text-gray-400">Potential challenges and mainstream legal interpretations associated with sovereign citizen strategies.</p>
      <div className="space-y-4">
        {RISKS.map((risk, index) => (
          <div key={index} className="bg-gray-900 p-4 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-yellow-400">{risk.title}</h3>
            <p className="mt-2 text-gray-300"><span className="font-semibold">Description:</span> {risk.description}</p>
            <p className="mt-2 text-gray-300"><span className="font-semibold">Mainstream Mitigation:</span> {risk.mitigation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RiskMapper;
