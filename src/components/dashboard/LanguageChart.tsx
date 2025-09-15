import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
const LanguageChart = () => {
  // Mock data
  const data = [{
    date: '2023-01',
    english: 70,
    french: 20,
    german: 10
  }, {
    date: '2023-02',
    english: 72,
    french: 25,
    german: 15
  }, {
    date: '2023-03',
    english: 75,
    french: 30,
    german: 20
  }, {
    date: '2023-04',
    english: 78,
    french: 35,
    german: 25
  }, {
    date: '2023-05',
    english: 80,
    french: 40,
    german: 30
  }, {
    date: '2023-06',
    english: 85,
    french: 45,
    german: 35
  }];
  return <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">
        Language Development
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
            <Line type="monotone" dataKey="english" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="french" stroke="#82ca9d" />
            <Line type="monotone" dataKey="german" stroke="#ffc658" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>;
};
export default LanguageChart;