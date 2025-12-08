import React, { useState, useEffect } from 'react';
import { gemini } from '../services/gemini';
import { Loader2, AlertTriangle, Lightbulb, FileText, Check, X } from 'lucide-react';

interface GeneratedClause {
  clause: string;
  rationale: string;
  risk: 'Low' | 'Medium' | 'High' | string;
}

interface ClauseGeneratorModalProps {
  show: boolean;
  onClose: () => void;
  onClauseGenerated: (clause: string) => void;
}

const ClauseGeneratorModal: React.FC<ClauseGeneratorModalProps> = ({ show, onClose, onClauseGenerated }) => {
  const [prompt, setPrompt] = useState('');
  const [generated, setGenerated] = useState<GeneratedClause | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (show) {
      // Reset state when shown
      setPrompt('');
      setGenerated(null);
      setError(null);
    }
  }, [show]);

  if (!show) {
    return null;
  }

  const handleGenerate = async () => {
    if (!prompt) {
      setError('Please enter a prompt for the clause you want to generate.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGenerated(null);

    try {
      const response = await gemini.generateClause(prompt);
      const parsed = JSON.parse(response);
      if (parsed.error) {
        setError(parsed.error);
      } else {
        setGenerated(parsed);
      }
    } catch (e) {
      setError('An unexpected error occurred while generating the clause.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseClause = () => {
    if (generated) {
      onClauseGenerated(generated.clause);
      onClose();
    }
  };
  
  const getRiskColor = (risk: GeneratedClause['risk']) => {
    switch (risk) {
      case 'Low': return 'text-green-400 border-green-400';
      case 'Medium': return 'text-yellow-400 border-yellow-400';
      case 'High': return 'text-red-400 border-red-400';
      default: return 'text-gray-400 border-gray-400';
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-green-400">AI Clause Generator</h2>
                <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-700">
                    <X size={24} />
                </button>
            </div>
      
            <div className="space-y-4">
                <div>
                <label htmlFor="clause-prompt-modal" className="block text-sm font-medium mb-1">Your Prompt</label>
                <textarea
                    id="clause-prompt-modal"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={3}
                    className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-2 focus:outline-none focus:ring-green-500 focus:border-green-500"
                    placeholder="e.g., 'A clause that waives the right to a jury trial...'"
                />
                </div>
                <button
                type="button"
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-500"
                >
                {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Lightbulb className="mr-2" />}
                {isLoading ? 'Generating...' : 'Generate Clause'}
                </button>
            </div>

            {error && <p className="mt-4 text-red-500">{error}</p>}

            {generated && (
                <div className="mt-6 space-y-4">
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h3 className="text-lg font-semibold flex items-center mb-2">
                        <FileText className="mr-2" /> Generated Clause
                    </h3>
                    <p className="text-gray-300 font-mono text-sm">{generated.clause}</p>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h3 className="text-lg font-semibold flex items-center mb-2">
                        <Lightbulb className="mr-2" /> Rationale
                    </h3>
                    <p className="text-gray-400 text-sm">{generated.rationale}</p>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                    <h3 className="text-lg font-semibold flex items-center mb-2">
                        <AlertTriangle className="mr-2" /> Risk Analysis
                    </h3>
                    <p className={`font-bold text-sm px-2 py-1 inline-block rounded-md border ${getRiskColor(generated.risk)}`}>
                        {generated.risk}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleUseClause}
                    className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                >
                    <Check className="mr-2" />
                    Use This Clause
                </button>
                </div>
            )}
        </div>
    </div>
  );
};

export default ClauseGeneratorModal;
