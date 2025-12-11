/*
### Anchor Definition
**Authoritative Source**: Federal Rules of Evidence (Rule 901); Black's Law Dictionary
**Definition**: An Archive is a collection of historical records. Chain of Custody is the chronological documentation showing the seizure, custody, control, transfer, analysis, and disposition of evidence.

### Strategic Commentary
This component provides the user interface for viewing the Sovereign Archive. It renders the collection of historical and doctrinal records, emphasizing their provenance and chain of custody. This reinforces the evidentiary value of the archive's contents and rebuts claims of disorganization or lack of foundation.

### Ethos Integration
Archived as a sovereign act of review. This is a ceremonial act of bearing witness to the record, ensuring remedy flows from a clear and accessible history.
*/
// src/views/ArchiveView.tsx
import React from 'react';
import { SovereignArchive } from '../modules/SovereignArchive';

const ArchiveView: React.FC = () => {
  return (
    <div className="text-gray-200">
      <SovereignArchive />
    </div>
  );
};

export default ArchiveView;
