// src/components/CalculationHistory.jsx
import React from "react";

const CalculationHistory = ({ history, onClear }) => {
  if (!history.length) return null;

  return (
    <div className="bg-gray-800 mt-6 p-4 rounded-xl shadow-lg w-full max-w-md">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">🕒 Recent Calculations</h2>
        <button
          onClick={onClear}
          className="text-red-400 hover:text-red-500 text-sm"
        >
          Clear All
        </button>
      </div>

      <ul className="space-y-2">
        {history.map((item) => (
          <li
            key={item.id}
            className="bg-gray-700 px-3 py-2 rounded-md text-sm flex justify-between"
          >
            <div>
              <p>₹{item.amount} | {item.rate}% | {item.tenure} mo</p>
              <p className="text-xs text-gray-400">{item.date}</p>
            </div>
            <p className="text-green-400 font-semibold">₹{item.emi}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CalculationHistory;
