import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    tooltip: {
      callbacks: {
        label: function (tooltipItem: any) {
          return `${tooltipItem.dataset.label}: ${tooltipItem.raw}`;
        },
      },
    },
  },
};

interface NewReferralChartProps {
  labels: string[];
  data: number[];
}

export const NewReferralChart: React.FC<NewReferralChartProps> = ({ labels, data}) => {
  const chartData = useMemo(() => ({
    labels: labels,
    datasets: [
      {
        label: 'Number of Referrals',
        data: data,
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  }), [labels, data]);
  
  // @ts-ignore
  return <Bar data={chartData} options={options} />;
};
