/*
### Anchor Definition
**Authoritative Source**: Scalia & Garner, *Reading Law: The Interpretation of Legal Texts*; Sutherland, *Statutes and Statutory Construction*.
**Definition**: Statutory Interpretation is the process by which courts interpret and apply legislation. The "Canons of Construction" are the established maxims and presumptions, both semantic and substantive, used by the judiciary to analyze the meaning of legal texts.

### Strategic Commentary
This component scans legal documents for semantic patterns, terms of art, and language that may have a specific legal construction. It acts as an early-warning system, identifying potentially ambiguous language and flagging terms that are subject to established canons of construction. This rebuts claims of ignorance by demonstrating a deliberate and scholarly analysis of the document's text.

### Ethos Integration
Archived as a sovereign act of interpretation. This is a ceremonial act of close reading, ensuring remedy flows from a deep understanding of the language of the law.
*/
import React, { useState } from 'react';
import { gemini } from '../services/gemini';
import { Loader2, AlertCircle, Search } from 'lucide-react';

interface Finding {
    keyword: string;
    explanation: string;
    suggestion: string;
}

const SemanticScanner: React.FC = () => {
    const [text, setText] = useState('');
    const [findings, setFindings] = useState<Finding[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleScan = async () => {
        if (!text) {
            setError('Please enter text to scan.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setFindings([]);

        try {
            const response = await gemini.scanForJurisdiction(text);
            const parsed = JSON.parse(response);
            if (parsed.error) {
                setError(parsed.error);
            } else {
                setFindings(parsed.findings);
            }
        } catch (e) {
            setError('An unexpected error occurred while scanning the text.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-orange-400">Jurisdiction & Semantic Scanner</h2>
            <div className="space-y-4">
                <div>
                    <label htmlFor="text-to-scan" className="block text-sm font-medium mb-1">Text to Scan</label>
                    <textarea
                        id="text-to-scan"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        rows={6}
                        className="w-full bg-gray-700 border-gray-600 rounded-md shadow-sm p-2 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                        placeholder="Paste your legal text here to scan for jurisdictional keywords..."
                    />
                </div>
                <button
                    type="button"
                    onClick={handleScan}
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 disabled:bg-gray-500"
                >
                    {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Search className="mr-2" />}
                    {isLoading ? 'Scanning...' : 'Scan Text'}
                </button>
            </div>

            {error && <p className="mt-4 text-red-500">{error}</p>}

            {findings.length > 0 && (
                <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2">Findings:</h3>
                    <div className="space-y-4">
                        {findings.map((finding, index) => (
                            <div key={index} className="bg-gray-900 p-4 rounded-lg border border-orange-500/50">
                                <h4 className="font-bold text-orange-400 flex items-center">
                                    <AlertCircle className="mr-2" />
                                    Keyword Found: "{finding.keyword}"
                                </h4>
                                <p className="text-sm text-gray-300 mt-2"><span className="font-semibold">Explanation:</span> {finding.explanation}</p>
                                <p className="text-sm text-gray-300 mt-2"><span className="font-semibold">Suggestion:</span> {finding.suggestion}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SemanticScanner;
