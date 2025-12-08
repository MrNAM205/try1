// src/views/RemedyView.tsx
import React from 'react';
import RiskMapper from '../components/RiskMapper';

const RemedyView: React.FC = () => {
  return (
    <div className="text-gray-200">
      <h1 className="text-2xl font-bold mb-4">Remedy Flow Module</h1>
      <p className="mb-4">Interactive scripts for discharge routing and refusal rebuttals.</p>
      <RiskMapper />
    </div>
  );
};

export default RemedyView;
