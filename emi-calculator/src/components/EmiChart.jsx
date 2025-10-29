import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#3B82F6", "#F97316"]; // Blue & Orange

const EmiChart = ({ principal, totalInterest }) => {
  const data = [
    { name: "Principal", value: principal },
    { name: "Interest", value: totalInterest },
  ];

  return (
    <div className="w-full md:w-1/2 h-64 bg-gray-900 p-4 rounded-xl shadow-md">
      <h3 className="text-xl font-semibold text-center mb-3 text-blue-400">
        EMI Breakdown
      </h3>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={90}
            dataKey="value"
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#1E293B",
              border: "none",
              color: "#fff",
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmiChart;
