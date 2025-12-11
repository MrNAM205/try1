/*
### Anchor Definition
**Authoritative Source**: Black's Law Dictionary; International Law
**Definition**: Legal Personality is the status of an entity, whether a human (natural person) or a non-human entity (juridical person, e.g., a corporation or trust), as being capable of having legal rights and duties.

### Strategic Commentary
This component serves as a secure vault for storing and managing distinct legal personae. It provides a clear, auditable record of the different capacities (e.g., natural person, surety, agent) the user may act in, preventing commingling and strengthening the legal separation between them. This rebuts claims of acting in a single, monolithic capacity.

### Ethos Integration
Archived as a sovereign act of identity management. This is a ceremonial act of organizing one's legal roles, ensuring remedy flows from the correct and intended legal person.
*/
import React, { useState, useEffect } from 'react';
import { list, put, get } from '../lib/store';
import type { Persona } from '../domain/Persona';
import { cryptoService } from '../services/crypto';
import { Key } from 'lucide-react';

interface StoredPersona extends Persona {
    privateKey: JsonWebKey;
    publicKey: JsonWebKey;
}

interface KeyPair {
    privateKey: JsonWebKey;
    publicKey: JsonWebKey;
}

export function PersonaVault() {
    const [personas, setPersonas] = useState<StoredPersona[]>([]);
    const [givenName, setGivenName] = useState('');
    const [familyName, setFamilyName] = useState('');
    const [mailingAddress, setMailingAddress] = useState('');
    const [domicileDeclaration, setDomicileDeclaration] = useState('');

    useEffect(() => {
        const loadedPersonas = list<Persona>('personas');
        const storedPersonas = loadedPersonas.map(p => {
            const keys = get<KeyPair>('keys', p.keyPairId);
            return { ...p, ...keys } as StoredPersona;
        });
        setPersonas(storedPersonas);
    }, []);

    const handleAddPersona = async (e: React.FormEvent) => {
        e.preventDefault();
        const { privateKey, publicKey } = await cryptoService.generateKeyPair();
        const keyPairId = crypto.randomUUID();
        
        const newPersona: Persona = {
            id: crypto.randomUUID(),
            givenName,
            familyName,
            tradeNameAllCaps: `${givenName} ${familyName}`.toUpperCase(),
            mailingAddress,
            domicileDeclaration,
            keyPairId: keyPairId,
            createdAt: new Date().toISOString(),
        };

        put('personas', newPersona.id, newPersona);
        put('keys', keyPairId, { privateKey, publicKey });

        setPersonas(prev => [...prev, { ...newPersona, privateKey, publicKey }]);
        
        // Clear form
        setGivenName('');
        setFamilyName('');
        setMailingAddress('');
        setDomicileDeclaration('');
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold">Persona Vault</h2>
                <p className="text-gray-400">Manage your sovereign personas and their cryptographic keys.</p>
            </div>

            <form onSubmit={handleAddPersona} className="bg-gray-800 p-4 rounded-lg border border-gray-700 space-y-4">
                <h3 className="text-lg font-semibold">Create New Persona</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input value={givenName} onChange={e => setGivenName(e.target.value)} placeholder="Given Name (e.g., John)" className="bg-gray-700 p-2 rounded" required />
                    <input value={familyName} onChange={e => setFamilyName(e.target.value)} placeholder="Family Name (e.g., Doe)" className="bg-gray-700 p-2 rounded" required />
                    <input value={mailingAddress} onChange={e => setMailingAddress(e.target.value)} placeholder="Mailing Address" className="bg-gray-700 p-2 rounded md:col-span-2" required />
                    <textarea value={domicileDeclaration} onChange={e => setDomicileDeclaration(e.target.value)} placeholder="Domicile Declaration" className="bg-gray-700 p-2 rounded md:col-span-2" required />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Create Persona & Generate Keys
                </button>
            </form>

            <div className="space-y-4">
                 {personas.map(p => (
                    <div key={p.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="text-sm opacity-70">{new Date(p.createdAt).toLocaleString()}</div>
                                <div className="font-bold text-xl text-blue-400">{p.tradeNameAllCaps}</div>
                            </div>
                            <div className="text-xs text-gray-500">ID: {p.id}</div>
                        </div>
                        <div className="mt-4 space-y-2">
                            <div><span className="font-semibold">Mailing:</span> {p.mailingAddress}</div>
                            <div className="italic"><span className="font-semibold not-italic">Declaration:</span> {p.domicileDeclaration}</div>
                            <div className="mt-2 pt-2 border-t border-gray-700">
                                <h4 className="font-semibold text-blue-300 flex items-center"><Key size={16} className="mr-2" /> Public Key (JWK)</h4>
                                <pre className="text-xs bg-gray-900 p-2 rounded mt-1 overflow-x-auto">
                                    {JSON.stringify(p.publicKey, null, 2)}
                                </pre>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
