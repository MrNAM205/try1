import React, { createContext, useState } from 'react';
import { ChecklistItem } from '../types';
import { BC_STEPS, FILE_NUMBER_STEPS, CUSIP_STEPS, LONG_FORM_BC_STEPS } from '../data/content';

interface AppContextProps {
  checklist: ChecklistItem[];
  updateChecklist: (index: number) => void;
  fileNumberChecklist: ChecklistItem[];
  updateFileNumberChecklist: (index: number) => void;
  cusipChecklist: ChecklistItem[];
  updateCusipChecklist: (index: number) => void;
  longFormBcChecklist: ChecklistItem[];
  updateLongFormBcChecklist: (index: number) => void;
}

export const AppContext = createContext<AppContextProps>({
  checklist: [],
  updateChecklist: () => {},
  fileNumberChecklist: [],
  updateFileNumberChecklist: () => {},
  cusipChecklist: [],
  updateCusipChecklist: () => {},
  longFormBcChecklist: [],
  updateLongFormBcChecklist: () => {},
});

export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [checklist, setChecklist] = useState<ChecklistItem[]>(BC_STEPS);
  const [fileNumberChecklist, setFileNumberChecklist] = useState<ChecklistItem[]>(FILE_NUMBER_STEPS);
  const [cusipChecklist, setCusipChecklist] = useState<ChecklistItem[]>(CUSIP_STEPS);
  const [longFormBcChecklist, setLongFormBcChecklist] = useState<ChecklistItem[]>(LONG_FORM_BC_STEPS);

  const updateChecklist = (index: number) => {
    const newChecklist = [...checklist];
    newChecklist[index].completed = !newChecklist[index].completed;
    setChecklist(newChecklist);
  };

  const updateFileNumberChecklist = (index: number) => {
    const newChecklist = [...fileNumberChecklist];
    newChecklist[index].completed = !newChecklist[index].completed;
    setFileNumberChecklist(newChecklist);
  };

  const updateCusipChecklist = (index: number) => {
    const newChecklist = [...cusipChecklist];
    newChecklist[index].completed = !newChecklist[index].completed;
    setCusipChecklist(newChecklist);
  };

  const updateLongFormBcChecklist = (index: number) => {
    const newChecklist = [...longFormBcChecklist];
    newChecklist[index].completed = !newChecklist[index].completed;
    setLongFormBcChecklist(newChecklist);
  };

  return (
    <AppContext.Provider value={{ checklist, updateChecklist, fileNumberChecklist, updateFileNumberChecklist, cusipChecklist, updateCusipChecklist, longFormBcChecklist, updateLongFormBcChecklist }}>
      {children}
    </AppContext.Provider>
  );
};
