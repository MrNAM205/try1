// src/views/FinancialView.tsx
import React from 'react';
import UCCFilingCreator from '../components/UCCFilingCreator';

const FinancialView: React.FC = () => {
  return (
    <div className="text-gray-200">
      <h1 className="text-2xl font-bold mb-4">Financial Instruments Module</h1>
      <p className="mb-4">UCC filing creator with inline statutory references.</p>
      <UCCFilingCreator />
    </div>
  );
};

export default FinancialView;
