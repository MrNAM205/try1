import { CorrespondenceItem } from '../types';

export const CORRESPONDENCE_ITEMS: CorrespondenceItem[] = [
  {
    id: 1,
    date: '2025-12-05',
    agency: 'State Vital Records Office',
    agent: 'John Doe',
    contactMethod: 'Certified Mail',
    requestSummary: 'Requested certified long-form birth certificate with registration/file number.',
    responseSummary: 'Received short-form certificate. No file number included.',
    citedPolicies: 'N/A',
    status: 'Open',
  },
  {
    id: 2,
    date: '2025-11-20',
    agency: 'County Clerk',
    agent: 'Jane Smith',
    contactMethod: 'Phone',
    requestSummary: 'Inquired about the process for obtaining the registration number.',
    responseSummary: 'Agent claimed no knowledge of such a number and stated they only provide standard certificates.',
    citedPolicies: 'Internal Policy ABC-123 (verbal)',
    status: 'Closed',
  },
];
