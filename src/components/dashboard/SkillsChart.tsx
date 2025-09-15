import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
const SkillsChart = () => {
  // Mock data
  const data = [{
    date: '2023-01',
    laravel: 60,
    react: 40,
    nodejs: 30
  }, {
    date: '2023-02',
    laravel: 65,
    react: 45,
    nodejs: 35
  }, {
    date: '2023-03',
    laravel: 70,
    react: 50,
    nodejs: 40
  }, {
    date: '2023-04',
    laravel: 72,
    react: 55,
    nodejs: 45
  }, {
    date: '2023-05',
    laravel: 75,
    react: 60,
    nodejs: 50
  }, {
    date: '2023-06',
    laravel: 80,
    react: 65,
    nodejs: 55
  }];
  return <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">
        Skill Development
      </h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5
        }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="laravel" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="react" stroke="#82ca9d" />
            <Line type="monotone" dataKey="nodejs" stroke="#ffc658" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>;
};
export default SkillsChart;