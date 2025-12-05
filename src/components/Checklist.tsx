import React from 'react';
import { ChecklistItem as ChecklistItemType } from '../types';

interface ChecklistProps {
  checklist: ChecklistItemType[];
  onCheckboxChange: (index: number) => void;
}

const Checklist: React.FC<ChecklistProps> = ({ checklist, onCheckboxChange }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Checklist</h2>
      <ul>
        {checklist.map((item, index) => (
          <li key={index} className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => onCheckboxChange(index)}
              className="mr-2"
            />
            <div>
              <h3 className="font-bold">{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Checklist;
