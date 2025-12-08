// src/views/AnalyticsView.tsx
import React from 'react';
import AnalyticsDashboard from '../components/AnalyticsDashboard';

const AnalyticsView: React.FC = () => {
  return (
    <div className="text-gray-200">
      <h1 className="text-3xl font-bold mb-2">Analytics</h1>
      <p className="text-gray-400 mb-6">
        Visualize your progress and track key metrics across the application.
      </p>
      <AnalyticsDashboard />
    </div>
  );
};

export default AnalyticsView;
