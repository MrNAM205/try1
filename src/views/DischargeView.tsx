import React from 'react';
import { Typography } from '@mui/material';

const DischargeView: React.FC = () => {
  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Discharge & Routing
      </Typography>
      <Typography variant="body1">
        This module will guide you through the process of discharging debts and routing correspondence.
      </Typography>
    </div>
  );
};

export default DischargeView;
