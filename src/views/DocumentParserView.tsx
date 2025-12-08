// src/views/DocumentParserView.tsx
import React from 'react';
import PDFParser from '../components/PDFParser';

const DocumentParserView: React.FC = () => {
  return (
    <div className="text-gray-200">
      <h1 className="text-3xl font-bold mb-2">Document Parser</h1>
      <p className="text-gray-400 mb-6">
        Extract text from PDF documents. This is the first step in the Parse → Draft → Sign → Archive workflow.
      </p>
      <PDFParser />
    </div>
  );
};

export default DocumentParserView;
