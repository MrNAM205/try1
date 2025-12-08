import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const mockData = {
  remedies: [
    { name: 'Generated', value: 42 },
    { name: 'Signed', value: 18 },
  ],
  violations: [
    { name: 'FDCPA', value: 12 },
    { name: 'FCRA', value: 25 },
    { name: 'TILA', value: 5 },
  ],
  instrumentsParsed: [
    { month: 'Jan', count: 50 },
    { month: 'Feb', count: 65 },
    { month: 'Mar', count: 82 },
    { month: 'Apr', count: 70 },
  ],
  trustCorpus: [
    { date: '2025-01-01', assets: 10000, flow: 0 },
    { date: '2025-02-01', assets: 12500, flow: 2500 },
    { date: '2025-03-01', assets: 11000, flow: -1500 },
    { date: '2025-04-01', assets: 15000, flow: 4000 },
  ]
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const AnalyticsDashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Remedies Generated vs. Signed */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-cyan-400">Remedies: Generated vs. Signed</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={mockData.remedies}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
            <XAxis dataKey="name" stroke="#A0AEC0" />
            <YAxis stroke="#A0AEC0" />
            <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
            <Legend />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Violations Logged */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-cyan-400">Logged Violations by Type</h3>
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie data={mockData.violations} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                    {mockData.violations.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
      </div>
      
      {/* Instruments Parsed */}
      <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 md:col-span-2">
        <h3 className="text-lg font-semibold mb-4 text-cyan-400">Instruments Parsed Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockData.instrumentsParsed}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey="month" stroke="#A0AEC0" />
                <YAxis stroke="#A0AEC0" />
                <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                <Legend />
                <Bar dataKey="count" fill="#82ca9d" />
            </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default AnalyticsDashboard;

