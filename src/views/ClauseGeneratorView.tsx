// src/views/ClauseGeneratorView.tsx
import React from 'react';
import ClauseGenerator from '../components/ClauseGenerator';

const ClauseGeneratorView: React.FC = () => {
  return (
    <div className="text-gray-200">
      <h1 className="text-3xl font-bold mb-2">AI Clause Generator</h1>
      <p className="text-gray-400 mb-6">
        Use the AI to draft specific legal clauses for your documents. Provide a clear prompt, and the AI will return a clause, its rationale, and a risk analysis.
      </p>
      <ClauseGenerator />
    </div>
  );
};

export default ClauseGeneratorView;
