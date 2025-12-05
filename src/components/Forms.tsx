import React from 'react';
import { FORM_GUIDES } from '../data/content';
import HiddenIdentifiers from './HiddenIdentifiers';
import { Typography, Link } from '@mui/material';

const Forms: React.FC = () => {
  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Forms & Identifiers
      </Typography>
      <HiddenIdentifiers />
      <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 4 }}>
        Form Guides
      </Typography>
      {Object.entries(FORM_GUIDES).map(([key, value]) => (
        <div key={key}>
          <h3>{value.title}</h3>
          <p>{value.description}</p>
          {key === 'CUSIP_Retrieval' && (
            <Link href="https://www.sec.gov/edgar/searchedgar/companysearch.html" target="_blank" rel="noopener noreferrer">
              Search SEC EDGAR
            </Link>
          )}
        </div>
      ))}
    </div>
  );
};

export default Forms;
