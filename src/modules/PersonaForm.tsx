// src/modules/PersonaForm.tsx
import { useState } from 'react';
import type { Persona } from '../domain/Persona';
import { put } from '../lib/store';

export function PersonaForm() {
  const [givenName, setGivenName] = useState('');
  const [familyName, setFamilyName] = useState('');
  const [tradeNameAllCaps, setTradeNameAllCaps] = useState('');
  const [mailingAddress, setMailingAddress] = useState('');
  const [domicileDeclaration, setDomicileDeclaration] = useState('');

  function save() {
    const persona: Persona = {
      id: crypto.randomUUID(),
      givenName,
      familyName,
      tradeNameAllCaps,
      mailingAddress,
      domicileDeclaration,
      keyPairId: 'default',
      createdAt: new Date().toISOString()
    };
    put('personas', persona.id, persona);
    alert('Persona saved to vault');
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl">Persona Setup</h2>

      <input
        className="card p-2 w-full"
        placeholder="Given Name"
        value={givenName}
        onChange={e => setGivenName(e.target.value)}
      />
      <input
        className="card p-2 w-full"
        placeholder="Family Name"
        value={familyName}
        onChange={e => setFamilyName(e.target.value)}
      />
      <input
        className="card p-2 w-full"
        placeholder="Trade Name (ALL CAPS)"
        value={tradeNameAllCaps}
        onChange={e => setTradeNameAllCaps(e.target.value)}
      />

      <label className="block">
        Mailing Address (deliverable)
        <input
          className="card p-2 w-full"
          value={mailingAddress}
          onChange={e => setMailingAddress(e.target.value)}
          placeholder="123 Main St, City, State ZIP"
        />
      </label>

      <label className="block">
        Domicile Declaration (sovereign)
        <textarea
          className="card p-2 w-full"
          value={domicileDeclaration}
          onChange={e => setDomicileDeclaration(e.target.value)}
          placeholder="e.g., domiciled on the land, not in commerce"
        />
      </label>

      <button className="btn" onClick={save}>Save Persona</button>
    </div>
  );
}
