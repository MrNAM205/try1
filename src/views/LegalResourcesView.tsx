import React, { useContext } from 'react';
import { LEGAL_REFERENCES, MAINSTREAM_LEGAL_REFERENCES } from '../data/content';
import { BookOpen } from 'lucide-react';
import { TransparencyContext } from '../context/TransparencyContext';

const LegalResourcesView: React.FC = () => {
  const { mode } = useContext(TransparencyContext);
  const references = mode === 'sovereign' ? LEGAL_REFERENCES : MAINSTREAM_LEGAL_REFERENCES;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 flex items-center">
        <BookOpen className="mr-2" /> Legal Resources
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {references.map((reference, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">{reference.title}</h2>
            <p className="mb-4">{reference.description}</p>
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LegalResourcesView;
