import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const RepaymentChart = ({ data }) => {
  return (
    <div className="w-full md:w-3/4 bg-gray-900 p-6 rounded-2xl shadow-lg">
      <h3 className="text-xl font-semibold text-center mb-4 text-blue-400">
        Loan Repayment Schedule
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F97316" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="month" stroke="#94A3B8" />
          <YAxis stroke="#94A3B8" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1E293B",
              border: "none",
              color: "#fff",
            }}
          />
          <Legend />

          <Area
            type="monotone"
            dataKey="principalPaid"
            stroke="#3B82F6"
            fillOpacity={1}
            fill="url(#colorPrincipal)"
            name="Principal Paid"
          />
          <Area
            type="monotone"
            dataKey="interestPaid"
            stroke="#F97316"
            fillOpacity={1}
            fill="url(#colorInterest)"
            name="Interest Paid"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RepaymentChart;
