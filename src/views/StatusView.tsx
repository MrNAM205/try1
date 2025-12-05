import React, { useState, useContext, useEffect } from 'react';
import Checklist from '../components/Checklist';
import Scripts from '../components/Scripts';
import Forms from '../components/Forms';
import LegalReferences from '../components/LegalReferences';
import { AppContext } from '../context/AppContext';
import { View } from '../App';
import { TransparencyContext } from '../context/TransparencyContext';
import { AlertTriangle } from 'lucide-react';

interface StatusViewProps {
  setView: (view: View, initialTab?: string) => void;
  initialTab?: string;
}

const StatusView: React.FC<StatusViewProps> = ({ setView, initialTab }) => {
  const [activeTab, setActiveTab] = useState(initialTab || '1');
  const { checklist, updateChecklist, longFormBcChecklist, updateLongFormBcChecklist } = useContext(AppContext);
  const { mode } = useContext(TransparencyContext);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const tabs = [
    { id: '1', label: 'BC Authentication' },
    { id: '2', label: 'Long-Form BC' },
    { id: '3', label: 'Scripts' },
    { id: '4', label: 'Forms & Identifiers' },
    { id: '5', label: 'Legal References' },
  ];

  return (
    <div>
      {mode === 'sovereign' && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert">
          <p className="font-bold flex items-center"><AlertTriangle className="mr-2" />Risk Warning</p>
          <p>Courts have historically rejected many sovereign citizen claims. Proceed with caution and understand the potential legal consequences.</p>
        </div>
      )}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <a
              key={tab.id}
              href="#"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {activeTab === '1' && <Checklist checklist={checklist} onCheckboxChange={updateChecklist} />}
        {activeTab === '2' && <Checklist checklist={longFormBcChecklist} onCheckboxChange={updateLongFormBcChecklist} />}
        {activeTab === '3' && <Scripts />}
        {activeTab === '4' && <Forms />}
        {activeTab === '5' && <LegalReferences />}
      </div>
    </div>
  );
};

export default StatusView;
