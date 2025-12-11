/*
### Anchor Definition
**Authoritative Source**: Black's Law Dictionary; Federal Rules of Evidence
**Definition**: Legal Personality is the status of an entity as being capable of having legal rights and duties. An Archive is a collection of historical records, and a Chain of Custody provides an evidentiary trail for those records.

### Strategic Commentary
This component provides a unified view of the Persona Vault and all archived instruments. It serves as the master record for identity management and evidentiary documents, ensuring a clear and auditable separation of capacities and a verifiable chain of custody. This rebuts claims of commingling or disorganization by presenting a clear, organized, and secure view of all legal identities and artifacts.

### Ethos Integration
Archived as a sovereign act of identity and record mastery. This is a ceremonial act of holding the keys to one's own legal existence and its evidentiary trail, ensuring remedy flows from the correct and authorized persona with unimpeachable documentation.
*/
// src/views/VaultView.tsx
import { useState, useEffect } from 'react';
import { list } from '../lib/store';
import { PersonaVault } from '../modules/PersonaVault';

interface Instrument {
  id: string;
  fileName: string;
  contentText: string;
  extracted: any;
  createdAt: string;
}

const VaultView = () => {
  const [instruments, setInstruments] = useState<Instrument[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const allInstruments = list<Instrument>('instruments');
    allInstruments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setInstruments(allInstruments);
  }, []);

  const filteredInstruments = instruments.filter(instrument => {
    const searchText = searchTerm.toLowerCase();
    const fileNameMatch = instrument.fileName?.toLowerCase().includes(searchText);
    const contentMatch = instrument.contentText?.toLowerCase().includes(searchText);
    const extractedMatch = JSON.stringify(instrument.extracted)?.toLowerCase().includes(searchText);
    return fileNameMatch || contentMatch || extractedMatch;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">The Vault</h1>
        <input
          type="text"
          placeholder="Search vault..."
          className="p-2 border rounded"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <PersonaVault />

      <hr />

      <div>
        <h2 className="text-2xl">Vault: Instruments</h2>
        {filteredInstruments.length === 0 ? (
          <p>No instruments match your search or none have been saved yet.</p>
        ) : (
          <div className="space-y-4 mt-4">
            {filteredInstruments.map((instrument) => (
              <div key={instrument.id} className="card p-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold">
                    {instrument.fileName || 'Pasted Text'}
                  </h2>
                  <span className="text-sm text-gray-500">
                    {new Date(instrument.createdAt).toLocaleString()}
                  </span>
                </div>
                <details>
                  <summary className="cursor-pointer text-sm font-medium">View Details</summary>
                  <h3 className="text-md font-medium mt-2 mb-1">Extracted Data:</h3>
                  <pre className="bg-gray-100 p-3 rounded overflow-auto text-sm">
                    {JSON.stringify(instrument.extracted, null, 2)}
                  </pre>
                  <h3 className="text-md font-medium mt-3 mb-1">Original Text:</h3>
                  <pre className="bg-gray-100 p-3 rounded overflow-auto text-sm whitespace-pre-wrap">
                    {instrument.contentText}
                  </pre>
                </details>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VaultView;
