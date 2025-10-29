import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Calendar, Heart, DollarSign } from "lucide-react";
import "../App.css";

export default function InsuranceCalculator() {
  const [name, setName] = useState("");
  const [age, setAge] = useState(25);
  const [sumInsured, setSumInsured] = useState(500000);
  const [premium, setPremium] = useState(null);

  const calculatePremium = () => {
    const baseRate = 0.003;
    const ageFactor = age < 30 ? 1 : age < 50 ? 1.5 : 2.2;
    const premiumValue = (sumInsured * baseRate * ageFactor).toFixed(2);
    setPremium(premiumValue);
  };

  return (
    <motion.div
      className="calculator-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2>🛡️ Insurance Premium Calculator</h2>

      {/* 🔹 User Inputs */}
      <div className="input-group">
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="slider-group">
        <label>Age: {age} years</label>
        <input
          type="range"
          min="18"
          max="70"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
        />
      </div>

      <div className="slider-group">
        <label>Sum Insured (₹): {sumInsured.toLocaleString()}</label>
        <input
          type="range"
          min="100000"
          max="2000000"
          step="50000"
          value={sumInsured}
          onChange={(e) => setSumInsured(Number(e.target.value))}
        />
      </div>

      {/* 🔘 Calculate Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={calculatePremium}
        className="calc-btn"
      >
        Calculate Premium
      </motion.button>

      {/* 🧍‍♂️ User Info Card */}
      {premium && (
        <motion.div
          className="user-info-card"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>🧍‍♂️ User Summary</h3>
          <div className="info-row">
            <User size={18} />
            <span>
              <strong>Name:</strong> {name || "Not Provided"}
            </span>
          </div>
          <div className="info-row">
            <Calendar size={18} />
            <span>
              <strong>Age:</strong> {age} years
            </span>
          </div>
          <div className="info-row">
            <Heart size={18} />
            <span>
              <strong>Sum Insured:</strong> ₹{sumInsured.toLocaleString()}
            </span>
          </div>
        </motion.div>
      )}

      {/* 💸 Result */}
      {premium && (
        <motion.div
          className="result"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3>💰 Estimated Annual Premium</h3>
          <p className="emi-value">₹{premium}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
