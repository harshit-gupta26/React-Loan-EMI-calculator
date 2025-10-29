// src/components/LoanCalculatorPDF.jsx
import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const LoanCalculatorPDF = () => {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);

  // Reference for PDF area
  const pdfRef = useRef();

  // 🧮 EMI Calculation Formula
  const calculateEMI = () => {
    const principal = parseFloat(amount);
    const monthlyRate = parseFloat(rate) / 12 / 100;
    const months = parseInt(tenure);

    if (!principal || !monthlyRate || !months) return;

    const emiValue =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalAmt = emiValue * months;
    const interest = totalAmt - principal;

    setEmi(emiValue.toFixed(2));
    setTotalInterest(interest.toFixed(2));
    setTotalPayment(totalAmt.toFixed(2));
  };

  // 📤 Download PDF Function
  const downloadPDF = async () => {
    const element = pdfRef.current;
    const canvas = await html2canvas(element, { scale: 2, backgroundColor: "#111827" });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("EMI_Summary.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-semibold mb-6">💰 Loan EMI Calculator</h1>

      <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-full max-w-md space-y-4">
        <div>
          <label className="block text-sm mb-1">Loan Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Interest Rate (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Tenure (Months)</label>
          <input
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            className="w-full px-3 py-2 rounded-md bg-gray-700 text-white outline-none"
          />
        </div>

        <button
          onClick={calculateEMI}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all py-2 rounded-lg font-semibold mt-2"
        >
          Calculate EMI
        </button>
      </div>

      {/* ✅ PDF Content Section */}
      {emi && (
        <div
          ref={pdfRef}
          className="bg-gray-800 mt-8 p-6 rounded-xl shadow-lg w-full max-w-md text-left space-y-3"
        >
          <h2 className="text-xl font-semibold text-center mb-2 text-blue-400">
            EMI Summary
          </h2>
          <p><strong>Loan Amount:</strong> ₹{amount}</p>
          <p><strong>Interest Rate:</strong> {rate}%</p>
          <p><strong>Tenure:</strong> {tenure} months</p>
          <p><strong>Monthly EMI:</strong> ₹{emi}</p>
          <p><strong>Total Interest:</strong> ₹{totalInterest}</p>
          <p><strong>Total Payment:</strong> ₹{totalPayment}</p>

          <p className="text-xs text-gray-400 text-center mt-2">
            Generated on: {new Date().toLocaleString()}
          </p>
        </div>
      )}

      {emi && (
        <button
          onClick={downloadPDF}
          className="mt-4 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition-all font-semibold"
        >
          📤 Download PDF
        </button>
      )}
    </div>
  );
};

export default LoanCalculatorPDF;
