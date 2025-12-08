// src/modules/Jarvis.tsx
import { useState } from 'react';
import { gemini } from '../services/gemini';
import { put } from '../lib/store';

export function Jarvis() {
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [extraction, setExtraction] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    // Read file contents
    const reader = new FileReader();
    reader.onload = async () => {
      const content = reader.result?.toString() ?? '';
      setText(content);
    };
    reader.readAsText(file); // works for .txt, .json, .csv
    // For PDF/images you’d integrate a parser later (pdf.js, OCR)
  }

  async function extract() {
    setLoading(true);
    const raw = await gemini.extractInstrument(text);
    try {
      setExtraction(JSON.parse(raw));
    } catch {
      setExtraction({ error: 'Parse failed', raw });
    }
    setLoading(false);
  }

  function save() {
    const id = crypto.randomUUID();
    put('instruments', id, {
      id,
      fileName,
      contentText: text,
      extracted: extraction,
      createdAt: new Date().toISOString()
    });
    alert('Saved to vault');
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl">JARVIS: Instrument parser</h2>

      {/* Upload option */}
      <input
        type="file"
        accept=".txt,.json,.csv"
        onChange={handleFileUpload}
        className="block mb-2"
      />
      {fileName && <div className="text-sm opacity-70">Uploaded: {fileName}</div>}

      {/* Text area fallback */}
      <textarea
        className="w-full h-40 p-3 card"
        placeholder="Paste bill or statement text…"
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <div className="flex gap-2">
        <button className="btn" onClick={extract} disabled={loading || !text}>
          {loading ? 'Parsing…' : 'Extract'}
        </button>
        <button className="btn" onClick={save} disabled={!extraction}>
          Save
        </button>
      </div>

      <pre className="card p-3 overflow-auto">
        {JSON.stringify(extraction, null, 2) || 'No data yet'}
      </pre>
    </div>
  );
}
