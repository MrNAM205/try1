// src/modules/PersonaVault.tsx
import { list } from '../lib/store';
import type { Persona } from '../domain/Persona';

export function PersonaVault() {
  const personas = list<Persona>('personas');
  return (
    <div className="space-y-4">
      <h2 className="text-2xl">Vault: Personas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {personas.map(p => (
          <div key={p.id} className="card p-3">
            <div className="text-sm opacity-70">{new Date(p.createdAt).toLocaleString()}</div>
            <div className="font-bold">{p.tradeNameAllCaps}</div>
            <div className="mt-2">Mailing: {p.mailingAddress}</div>
            <div className="mt-2 italic">Declaration: {p.domicileDeclaration}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
