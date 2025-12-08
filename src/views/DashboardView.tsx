// src/views/DashboardView.tsx
import React from 'react';
import { Jarvis } from '../modules/Jarvis';
import { PersonaForm } from '../modules/PersonaForm';

const DashboardView: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Charter Dashboard</h1>
      <p>Lawful AI Reasoning Charter content will be displayed here.</p>
      {/* Add toggles for Reasoning, Memory, Narration */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div>
          <Jarvis />
        </div>
        <div>
          <PersonaForm />
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
