import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import EmiChart from "../components/EmiChart";
import ResultCard from "../components/ResultCard";
import RepaymentChart from "../components/RepaymentChart";
import CalculationHistory from "../components/CalculationHistory";

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8);
  const [loanTenure, setLoanTenure] = useState(5); // years
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [repaymentData, setRepaymentData] = useState([]);
  const [history, setHistory] = useState([]);

  // ✅ Load saved history on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("loanHistory")) || [];
    setHistory(saved);
  }, []);

  // ✅ Main EMI + Schedule Calculation
  const calculateEMIandSchedule = () => {
    const P = Number(loanAmount);
    const R = Number(interestRate) / 12 / 100;
    const N = Number(loanTenure) * 12;

    if (!P || !R || !N) return;

    const EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const total = EMI * N;
    const interest = total - P;

    setEmi(EMI.toFixed(2));
    setTotalInterest(interest.toFixed(2));
    setTotalPayment(total.toFixed(2));

    // Repayment schedule
    let balance = P;
    const schedule = [];
    for (let month = 1; month <= N; month++) {
      const interestPaid = balance * R;
      const principalPaid = EMI - interestPaid;
      balance -= principalPaid;
      schedule.push({
        month,
        principalPaid: Number(principalPaid.toFixed(2)),
        interestPaid: Number(interestPaid.toFixed(2)),
        remaining: Number(balance.toFixed(2)),
      });
    }
    setRepaymentData(schedule);

    // ✅ Save to localStorage (keep last 5)
    const newRecord = {
      id: Date.now(),
      loanAmount,
      interestRate,
      loanTenure,
      emi: EMI.toFixed(2),
      totalPayment: total.toFixed(2),
      totalInterest: interest.toFixed(2),
      date: new Date().toLocaleString(),
    };
    const updated = [newRecord, ...history].slice(0, 5);
    setHistory(updated);
    localStorage.setItem("loanHistory", JSON.stringify(updated));
  };

  // ✅ Clear all history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("loanHistory");
  };

  return (
    <motion.div
      className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center justify-center p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Input + EMI Calculation Card */}
      <motion.div
        className="w-full max-w-2xl bg-gray-900 p-6 rounded-2xl shadow-lg"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-center text-blue-400 mb-6">
          💰 Loan EMI & Repayment Calculator
        </h1>

        {/* Input Fields */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1">Loan Amount (₹)</label>
            <input
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(+e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1">Interest Rate (%)</label>
            <input
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(+e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1">Loan Tenure (Years)</label>
            <input
              type="number"
              value={loanTenure}
              onChange={(e) => setLoanTenure(+e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={calculateEMIandSchedule}
            className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg font-medium transition"
          >
            Calculate EMI & Generate Graph
          </motion.button>
        </div>

        {/* Result Section */}
        {emi && (
          <motion.div
            className="mt-8 text-center space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <ResultCard
              title="Your Monthly EMI"
              value={`₹${emi}`}
              details={`Total Payable: ₹${totalPayment}`}
            />
            <p className="text-gray-300">Total Interest: ₹{totalInterest}</p>
          </motion.div>
        )}
      </motion.div>

      {/* EMI Breakdown Pie Chart */}
      {emi && (
        <motion.div
          className="mt-8 w-full max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <EmiChart
            principal={Number(loanAmount)}
            totalInterest={Number(totalInterest)}
          />
        </motion.div>
      )}

      {/* Loan Repayment Graph */}
      {repaymentData.length > 0 && (
        <motion.div
          className="mt-10 w-full max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-center text-blue-300 mb-4">
            Loan Repayment Schedule 📈
          </h2>
          <RepaymentChart data={repaymentData} />
        </motion.div>
      )}

      {/* ✅ Calculation History */}
      <motion.div
        className="mt-10 w-full max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <CalculationHistory history={history} onClear={clearHistory} />
      </motion.div>
    </motion.div>
  );
}
