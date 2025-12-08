// src/views/RemedyView.tsx
import React from 'react';
import AcceptedForValueForm from '../components/AcceptedForValueForm';
import UCCFilingCreator from '../components/UCCFilingCreator';

const RemedyView: React.FC = () => {
  return (
    <div className="text-gray-200 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Remedy Flow Module</h1>
        <p className="text-gray-400">Tools for debt discharge, UCC filings, and other commercial remedies.</p>
      </div>
      
      <div className="border-t border-gray-700 pt-8">
        <UCCFilingCreator />
      </div>

      <div className="border-t border-gray-700 pt-8">
        <AcceptedForValueForm />
      </div>
    </div>
  );
};

export default RemedyView;
