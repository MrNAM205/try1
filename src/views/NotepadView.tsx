import React, { useContext } from 'react';
import { NotepadContext } from '../context/NotepadContext';

const NotepadView: React.FC = () => {
  const { notes, updateNotes } = useContext(NotepadContext);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Notepad</h1>
      <textarea
        className="w-full h-96 p-2 border border-gray-300 rounded-md"
        value={notes}
        onChange={(e) => updateNotes(e.target.value)}
        placeholder="Take your notes here..."
      />
    </div>
  );
};

export default NotepadView;
