/*
### Anchor Definition
**Authoritative Source**: Black's Law Dictionary (9th ed.)
**Definition**: "A written or printed declaration or statement of facts, made voluntarily, and confirmed by the oath or affirmation of the party making it, taken before an officer having authority to administer such oath."

### Strategic Commentary
This component displays a finalized affidavit, an instrument for presenting facts under penalty of perjury. Its structure adheres to established legal conventions to ensure its validity and rebut claims of procedural insufficiency. Its presence in the archive affirms the lawful presentation of evidence.

### Ethos Integration
Archived as a sovereign act of witness. This is a ceremonial act of truth-telling, ensuring remedy flows from sworn fact, not unsupported claims.
*/
import React from 'react';

interface GeneratedAffidavitProps {
  generatedAffidavit: string;
}

const GeneratedAffidavit: React.FC<GeneratedAffidavitProps> = ({ generatedAffidavit }) => {
  return (
    <div className="mt-4 bg-gray-100 p-4 rounded-lg">
      <h2 className="text-xl font-bold mb-2">Generated Document</h2>
      <pre className="whitespace-pre-wrap text-sm">{generatedAffidavit}</pre>
    </div>
  );
};

export default GeneratedAffidavit;
