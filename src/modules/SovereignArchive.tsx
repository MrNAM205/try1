// src/modules/SovereignArchive.tsx
import React from 'react';
import sovereignArchiveData from '../data/sovereignArchive.json';
import { AlertTriangle, Landmark, GitBranch } from 'lucide-react';

interface ArchiveEntry {
  id: string;
  teacher: string;
  doctrine: string;
  summary: string;
  citation: string;
  risk: 'Contested' | 'Rejected by courts' | 'Pseudolegal' | 'High' | string;
  lineage: string;
}

const getRiskAppearance = (risk: ArchiveEntry['risk']): { color: string, icon: React.ReactNode } => {
  switch (risk) {
    case 'Contested':
      return { color: 'text-yellow-400', icon: <AlertTriangle size={16} /> };
    case 'High':
      return { color: 'text-orange-500', icon: <AlertTriangle size={16} /> };
    case 'Rejected by courts':
    case 'Pseudolegal':
      return { color: 'text-red-500', icon: <AlertTriangle size={16} /> };
    default:
      return { color: 'text-gray-400', icon: <AlertTriangle size={16} /> };
  }
};

export function SovereignArchive() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Sovereign Doctrine Archive</h2>
        <p className="text-gray-400 mt-1">
          An archive of influential sovereign teachings for educational and historical purposes.
          <span className="font-bold text-yellow-400 block mt-2">
            Warning: Many of these doctrines are considered pseudolegal and have been rejected by courts. For educational use only.
          </span>
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(sovereignArchiveData as ArchiveEntry[]).map((entry) => (
          <div key={entry.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start">
                    <span className="font-bold text-lg text-blue-400">{entry.teacher}</span>
                    <div className={`flex items-center text-sm font-semibold ${getRiskAppearance(entry.risk).color}`}>
                        {getRiskAppearance(entry.risk).icon}
                        <span className="ml-1">{entry.risk}</span>
                    </div>
                </div>
                <h3 className="text-md font-semibold mt-2">{entry.doctrine}</h3>
                <p className="text-sm text-gray-400 mt-2">{entry.summary}</p>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700 text-xs text-gray-500 space-y-2">
                <div className="flex items-center"><Landmark size={14} className="mr-2" />Citation: {entry.citation}</div>
                <div className="flex items-center"><GitBranch size={14} className="mr-2" />Lineage: {entry.lineage}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
