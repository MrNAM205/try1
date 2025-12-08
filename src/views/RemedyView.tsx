// src/views/RemedyView.tsx
import React from 'react';
import AcceptedForValueForm from '../components/AcceptedForValueForm';
import UCCFilingCreator from '../components/UCCFilingCreator';
import tour from '../services/tour';
import { PlayCircle } from 'lucide-react';

const RemedyView: React.FC = () => {
  return (
    <div className="text-gray-200 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Remedy Flow Module</h1>
          <p className="text-gray-400">Tools for debt discharge, UCC filings, and other commercial remedies.</p>
        </div>
        <button 
          onClick={() => tour.start()}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
        >
          <PlayCircle className="mr-2" />
          Start Tour
        </button>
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
