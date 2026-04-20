// src/components/AnalyticsCharts.tsx
'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import {Line} from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

interface StatRecord {
  id: string;
  category: string;
  viewCount: number;
  date: string;
}

export default function AnalyticsCharts({data}: {data: StatRecord[]}) {
  const categories = ['History', 'Science', 'Literature', 'Sci-fi'];

  const chartColors: Record<string, {border: string; bg: string}> = {
    'History': {border: 'rgb(217, 119, 6)', bg: 'rgba(217, 119, 6, 0.1)'},
    'Science': {border: 'rgb(5, 150, 105)', bg: 'rgba(5, 150, 105, 0.1)'},
    'Literature': {border: 'rgb(124, 58, 237)', bg: 'rgba(124, 58, 237, 0.1)'},
    'Sci-fi': {border: 'rgb(37, 99, 235)', bg: 'rgba(37, 99, 235, 0.1)'},
  };

  const buildChartData = (categoryName: string) => {
    const categoryData = data.filter((d) => d.category === categoryName);

    return {
      labels: categoryData.map((d) => {
        const date = new Date(d.date);
        return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
      }),
      datasets: [
        {
          label: `${categoryName} Views`,
          data: categoryData.map((d) => d.viewCount),
          borderColor: chartColors[categoryName].border,
          backgroundColor: chartColors[categoryName].bg,
          fill: true,
          tension: 0.4,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    plugins: {legend: {display: false}},
    scales: {
      y: {beginAtZero: true, ticks: {precision: 0}},
    },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {categories.map((category) => (
        <div key={category} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">{category} (Last 30 Mins)</h3>
          <Line data={buildChartData(category)} options={chartOptions} />
        </div>
      ))}
    </div>
  );
}
