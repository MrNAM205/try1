import React, { createContext, useState } from 'react';

export type TransparencyMode = 'sovereign' | 'mainstream';

interface TransparencyContextProps {
  mode: TransparencyMode;
  toggleMode: () => void;
}

export const TransparencyContext = createContext<TransparencyContextProps>({
  mode: 'sovereign',
  toggleMode: () => {},
});

export const TransparencyProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [mode, setMode] = useState<TransparencyMode>('sovereign');

  const toggleMode = () => {
    setMode(mode === 'sovereign' ? 'mainstream' : 'sovereign');
  };

  return (
    <TransparencyContext.Provider value={{ mode, toggleMode }}>
      {children}
    </TransparencyContext.Provider>
  );
};
