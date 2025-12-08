// src/views/ScannerView.tsx
import React from 'react';
import SemanticScanner from '../components/SemanticScanner';

const ScannerView: React.FC = () => {
  return (
    <div className="text-gray-200">
      <h1 className="text-3xl font-bold mb-2">Semantic Scanner</h1>
      <p className="text-gray-400 mb-6">
        Analyze your documents for potentially compromising keywords and phrases.
      </p>
      <SemanticScanner />
    </div>
  );
};

export default ScannerView;
