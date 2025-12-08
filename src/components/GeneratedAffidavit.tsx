import React from 'react';

interface GeneratedAffidavitProps {
  generatedAffidavit: string;
}

const GeneratedAffidavit: React.FC<GeneratedAffidavitProps> = ({ generatedAffidavit }) => {
  return (
    <div className="mt-4 bg-gray-100 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-2">Generated Document</h2>
      <pre className="whitespace-pre-wrap text-sm">{generatedAffidavit}</pre>
    </div>
  );
};

export default GeneratedAffidavit;
