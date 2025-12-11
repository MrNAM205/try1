/*
### Anchor Definition
**Authoritative Source**: Black's Law Dictionary
**Definition**: A distinct section, paragraph, or provision in a legal document (such as a contract, deed, will, or statute) that relates to a particular point or addresses a specific matter.

### Strategic Commentary
This component generates specific, tailored clauses for insertion into legal documents. Its purpose is to ensure that user-generated artifacts are built from precise, well-defined legal concepts, thereby strengthening their validity and rebutting claims of vagueness or ambiguity. Each clause is a modular legal statement.

### Ethos Integration
Archived as a sovereign act of linguistic precision. This is a ceremonial act of clear statement, ensuring remedy flows from unambiguous and well-constructed legal arguments.
*/
import React, { useState } from 'react';
import { gemini } from '../services/gemini';
import { Loader2, AlertTriangle, Lightbulb, FileText } from 'lucide-react';

interface GeneratedClause {
  clause: string;
  rationale: string;
  risk: 'Low' | 'Medium' | 'High' | string;
}

const ClauseGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generated, setGenerated] = useState<GeneratedClause | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
  
  const getRiskColor = (risk: GeneratedClause['risk']) => {
    switch (risk) {
      case 'Low': return 'text-green-400 border-green-400';
      case 'Medium': return 'text-yellow-400 border-yellow-400';
      case 'High': return 'text-red-400 border-red-400';
      default: return 'text-gray-400 border-gray-400';
    }
  }

  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200">
      <div className="space-y-4">
        <div>
          <label htmlFor="clause-prompt" className="block text-sm font-medium mb-1">Your Prompt</label>
          <textarea
            id="clause-prompt"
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
        </div>
      )}
    </div>
  );
};

export default ClauseGenerator;
