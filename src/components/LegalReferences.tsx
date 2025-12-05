import React from 'react';
import { LEGAL_REFERENCES } from '../data/content';

const LegalReferences: React.FC = () => {
  return (
    <div>
      <h2>Legal References</h2>
      {LEGAL_REFERENCES.map((reference, index) => (
        <div key={index}>
          <h3>{reference.title}</h3>
          <p>{reference.description}</p>
          <a href={reference.url} target="_blank" rel="noopener noreferrer">
            Read more
          </a>
        </div>
      ))}
    </div>
  );
};

export default LegalReferences;
