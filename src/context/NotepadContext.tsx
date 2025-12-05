import React, { createContext, useState } from 'react';

interface NotepadContextProps {
  notes: string;
  updateNotes: (notes: string) => void;
}

export const NotepadContext = createContext<NotepadContextProps>({
  notes: '',
  updateNotes: () => {},
});

export const NotepadProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [notes, setNotes] = useState<string>('');

  const updateNotes = (newNotes: string) => {
    setNotes(newNotes);
  };

  return (
    <NotepadContext.Provider value={{ notes, updateNotes }}>
      {children}
    </NotepadContext.Provider>
  );
};
