// src/modules/LegalLibrary.tsx
import { useState, useEffect } from 'react';
import { getTerms, saveTerm } from '../lib/store';
import type { LegalTerm } from '../domain/LegalTerm';

export function LegalLibrary() {
  const [query, setQuery] = useState('');
  const [terms, setTerms] = useState<LegalTerm[]>([]);

  useEffect(() => {
    setTerms(getTerms());
  }, []);
  
  const filteredTerms = terms.filter(t => 
    t.term.toLowerCase().includes(query.toLowerCase()) ||
    t.definition.toLowerCase().includes(query.toLowerCase())
  );

  // In a real app, you would have a form to add new terms.
  // For now, this is just a display component.

  return (
    <div className="space-y-4">
      <h2 className="text-2xl">Legal Library</h2>
      <input
        className="card p-2 w-full"
        placeholder="Search legal term..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <div className="grid gap-3">
        {filteredTerms.length > 0 ? filteredTerms.map(t => (
          <div key={t.id} className="card p-3">
            <div className="font-bold">{t.term}</div>
            <div className="mt-2">{t.definition}</div>
            <div className="text-sm opacity-70 mt-2">Source: {t.source}</div>
            {t.citation && <div className="text-sm opacity-70">Citation: {t.citation}</div>}
            {t.riskLevel && <div className="text-sm opacity-70">Risk Level: {t.riskLevel}</div>}
          </div>
        )) : (
          <p>No terms found. You can add some via a starter dataset.</p>
        )}
      </div>
    </div>
  );
}
