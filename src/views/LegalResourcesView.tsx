import React, { useContext, useState } from 'react';
import { LEGAL_REFERENCES, MAINSTREAM_LEGAL_REFERENCES } from '../data/content';
import { BookOpen, Search } from 'lucide-react';
import { TransparencyContext } from '../context/TransparencyContext';
import { LegalLibrary } from '../modules/LegalLibrary';

const LegalResourcesView: React.FC = () => {
  const { mode } = useContext(TransparencyContext);
  const [searchTerm, setSearchTerm] = useState('');
  const references = mode === 'sovereign' ? LEGAL_REFERENCES : MAINSTREAM_LEGAL_REFERENCES;

  const filteredReferences = references.filter(ref => 
    ref.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    ref.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 text-gray-200 space-y-8">
      <div>
        <LegalLibrary />
      </div>

      <hr className="border-gray-700" />

      <div>
        <h1 className="text-2xl font-bold mb-4 flex items-center">
          <BookOpen className="mr-2" /> External Legal Library
        </h1>
        <div className="mb-4 relative">
          <input
            type="text"
            placeholder="Search library..."
            className="w-full bg-gray-800 border border-gray-600 rounded-lg py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" />
        </div>
        <div className="space-y-4">
          {filteredReferences.map((reference, index) => (
            <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <h2 className="text-xl font-bold mb-2 text-blue-400">{reference.title}</h2>
              <p className="mb-4 text-gray-300">{reference.description}</p>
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
    </div>
  );
};

export default LegalResourcesView;
