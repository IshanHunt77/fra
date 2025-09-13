import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

// Dummy data for charts per state/district
const dummyData = {
  mp: { approved: 4000, pending: 1500, forest: 50, water: 20, community: 20, agri: 10 },
  cg: { approved: 3800, pending: 1700, forest: 45, water: 25, community: 20, agri: 10 },
  od: { approved: 3200, pending: 1500, forest: 40, water: 30, community: 20, agri: 10 },
  mh: { approved: 2900, pending: 1300, forest: 35, water: 25, community: 30, agri: 10 },
  jh: { approved: 2700, pending: 1100, forest: 38, water: 20, community: 32, agri: 10 },
  all: { approved: 17600, pending: 7100, forest: 43, water: 24, community: 24, agri: 9 },
};

const stateOptions = [
  { value: 'all', label: 'All States' },
  { value: 'mp', label: 'Madhya Pradesh' },
  { value: 'cg', label: 'Chhattisgarh' },
  { value: 'od', label: 'Odisha' },
  { value: 'mh', label: 'Maharashtra' },
  { value: 'jh', label: 'Jharkhand' },
];

const districtOptions = {
  all: [{ value: 'all', label: 'All Districts' }],
  mp: [{ value: 'dindori', label: 'Dindori' }],
  cg: [{ value: 'bastar', label: 'Bastar' }],
  od: [{ value: 'mayurbhanj', label: 'Mayurbhanj' }],
  mh: [{ value: 'gadchiroli', label: 'Gadchiroli' }],
  jh: [{ value: 'khunti', label: 'Khunti' }],
};

const priorityDistricts = [
  { district: 'Bastar', state: 'Chhattisgarh', score: 92, pending: 245 },
  { district: 'Dindori', state: 'Madhya Pradesh', score: 88, pending: 189 },
  { district: 'Mayurbhanj', state: 'Odisha', score: 85, pending: 176 },
  { district: 'Gadchiroli', state: 'Maharashtra', score: 82, pending: 154 },
  { district: 'Khunti', state: 'Jharkhand', score: 79, pending: 132 },
];

export default function Dss() {
  const [selectedState, setSelectedState] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('all');

  const barChartRef = useRef(null);
  const pieChartRef = useRef(null);
  const barChartInstance = useRef(null);
  const pieChartInstance = useRef(null);

  // Update charts whenever state or district changes
  useEffect(() => {
    const stateData = dummyData[selectedState];

    // BAR CHART
    if (barChartRef.current) {
      const ctx = barChartRef.current.getContext('2d');
      if (barChartInstance.current) barChartInstance.current.destroy();

      barChartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Approved Claims', 'Pending Claims'],
          datasets: [
            {
              label: 'Claims',
              data: [stateData.approved, stateData.pending],
              backgroundColor: ['#4caf50', '#ff9800'],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
        },
      });
    }

    // PIE CHART
    if (pieChartRef.current) {
      const ctx = pieChartRef.current.getContext('2d');
      if (pieChartInstance.current) pieChartInstance.current.destroy();

      pieChartInstance.current = new Chart(ctx, {
        type: 'pie',
        data: {
          labels: ['Forest', 'Water', 'Community', 'Agricultural'],
          datasets: [
            {
              data: [stateData.forest, stateData.water, stateData.community, stateData.agri],
              backgroundColor: ['#2e7d32', '#1b5e20', '#81c784', '#a5d6a7'],
            },
          ],
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } },
      });
    }

    return () => {
      if (barChartInstance.current) barChartInstance.current.destroy();
      if (pieChartInstance.current) pieChartInstance.current.destroy();
    };
  }, [selectedState, selectedDistrict]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* HEADER */}
      <header className="bg-green-800 text-white p-6">
        <h1 className="text-2xl font-bold">Decision Support System</h1>
        <p className="text-green-100">FRA Atlas – Data-driven Governance Dashboard</p>
      </header>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-4 p-6 items-center bg-gray-100">
        <select
          className="px-4 py-2 rounded border"
          value={selectedState}
          onChange={e => {
            setSelectedState(e.target.value);
            setSelectedDistrict('all'); // reset district when state changes
          }}
        >
          {stateOptions.map(s => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <select
          className="px-4 py-2 rounded border"
          value={selectedDistrict}
          onChange={e => setSelectedDistrict(e.target.value)}
        >
          {districtOptions[selectedState].map(d => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        <div className="bg-white rounded shadow p-6 h-96">
          <h3 className="text-green-900 font-semibold mb-4">Claims Overview</h3>
          <canvas ref={barChartRef}></canvas>
        </div>
        <div className="bg-white rounded shadow p-6 h-96">
          <h3 className="text-green-900 font-semibold mb-4">Asset Distribution</h3>
          <canvas ref={pieChartRef}></canvas>
        </div>
      </div>

      {/* PRIORITY DISTRICTS */}
      <div className="p-6">
        <h3 className="text-green-900 font-semibold mb-4">Priority Districts</h3>
        <table className="w-full bg-white rounded shadow text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">District</th>
              <th className="p-2">Score</th>
              <th className="p-2">Pending</th>
            </tr>
          </thead>
          <tbody>
            {priorityDistricts.map((d, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-2 font-medium">{d.district} ({d.state})</td>
                <td className="p-2">{d.score}</td>
                <td className="p-2">{d.pending}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
