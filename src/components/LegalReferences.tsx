/*
### Anchor Definition
**Authoritative Source**: The Bluebook: A Uniform System of Citation / ALWD Guide to Legal Citation
**Definition**: A legal citation is a standardized method of referencing legal authorities and sources, such as case law, statutes, and regulations. It allows readers to locate and verify the sources relied upon in a legal argument or document.

### Strategic Commentary
This component provides access to and displays legal citations. Its purpose is to ensure every claim or statement can be directly tied to an authoritative source, forming the bedrock of the jurisprudential anchoring strategy. This rebuts claims of frivolity by demonstrating that all arguments are grounded in established law.

### Ethos Integration
Archived as a sovereign act of validation. This is a ceremonial act of showing proof, ensuring remedy flows from verifiable legal authority, not from opinion or unsupported belief.
*/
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
