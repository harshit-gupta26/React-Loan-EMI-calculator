import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      className="landing-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        className="landing-title"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        🧭 Welcome to Finance Calculator
      </motion.h1>

      <p className="landing-subtitle">
        Choose a tool to get started with your financial journey.
      </p>

      <div className="button-group">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="primary-btn"
          onClick={() => navigate("/loan")}
        >
          💸 Start Loan Calculator
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="secondary-btn"
          onClick={() => navigate("/insurance")}
        >
          🛡️ Start Insurance Calculator
        </motion.button>
      </div>
    </motion.div>
  );
}
