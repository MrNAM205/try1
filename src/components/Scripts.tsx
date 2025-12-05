import React, { useState, useEffect } from 'react';
import { IDENTITY } from '../data/content';

const Scripts: React.FC = () => {
  const [selectedScript, setSelectedScript] = useState<string | null>(null);
  const [scriptContent, setScriptContent] = useState<string>('');

  useEffect(() => {
    if (selectedScript) {
      fetch(`/src/data/scripts/${selectedScript}`)
        .then((response) => response.text())
        .then((text) => setScriptContent(text));
    }
  }, [selectedScript]);

  const handleLaunchScript = (script: string) => {
    if (selectedScript === script) {
      setSelectedScript(null);
      setScriptContent('');
    } else {
      setSelectedScript(script);
    }
  };

  return (
    <div>
      <h2>{IDENTITY.title}</h2>
      <p>{IDENTITY.description}</p>
      {IDENTITY.scripts.map((script, index) => (
        <div key={index}>
          <h3>{script.title}</h3>
          <p>{script.description}</p>
          <button onClick={() => handleLaunchScript(script.script)}>
            {selectedScript === script.script ? 'Hide Script' : 'Launch Script'}
          </button>
          {selectedScript === script.script && <pre>{scriptContent}</pre>}
        </div>
      ))}
    </div>
  );
};

export default Scripts;
