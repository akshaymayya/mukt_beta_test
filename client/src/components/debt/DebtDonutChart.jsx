import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../utils/formatCurrency';
import Decimal from 'decimal.js';

// Vibrant neon colors matching the dashboard theme
const COLORS = ['#FF4C8B', '#00D8FF', '#31E885', '#9B51E0', '#FFB020', '#FF3737'];

const DebtDonutChart = ({ loans }) => {
  if (!loans || loans.length === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <p className="text-gray-400 font-medium">No active loans to visualize.</p>
      </div>
    );
  }

  const data = loans.map((loan, index) => ({
    name: loan.lenderName,
    value: Number(loan.principalOutstanding),
    color: COLORS[index % COLORS.length]
  }));

  const totalDebt = loans.reduce(
    (acc, loan) => acc.plus(new Decimal(loan.principalOutstanding)),
    new Decimal(0)
  ).toNumber();

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl">
          <p className="text-white font-medium mb-1">{data.name}</p>
          <p className="text-lg font-bold" style={{ color: data.color }}>
            {formatCurrency(data.value)}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {((data.value / totalDebt) * 100).toFixed(1)}% of total debt
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-72 relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity outline-none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-1">Total Debt</p>
        <p className="text-2xl font-display font-bold text-white tracking-tight">
          {formatCurrency(totalDebt)}
        </p>
      </div>
    </div>
  );
};

export default DebtDonutChart;
