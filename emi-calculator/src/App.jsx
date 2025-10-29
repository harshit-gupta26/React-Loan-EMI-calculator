

// src/App.jsx
import React, { useState, useEffect } from "react";
import LoanCalculator from "./components/LoanCalculator";
import LoanCalculatorPDF from "./components/LoanCalculatorPDF";
import InsuranceCalculator from "./components/InsuranceCalculator";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

function App() {
  const [tab, setTab] = useState("loan");
  const [darkMode, setDarkMode] = useState(true);

  // Apply theme to body
  useEffect(() => {
    document.body.className = darkMode ? "dark-theme" : "light-theme";
  }, [darkMode]);

  return (
    <motion.div
      className="app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header Section */}
      <header className="header">
        <h1 className="app-title">💰 Finance Calculator Suite</h1>

        {/* 🌗 Theme Toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun size={22} /> : <Moon size={22} />}
        </motion.button>
      </header>

      {/* Tabs Section */}
      <motion.div
        className="tabs"
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setTab("loan")}
          className={tab === "loan" ? "active" : ""}
        >
          Loan EMI
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setTab("insurance")}
          className={tab === "insurance" ? "active" : ""}
        >
          Insurance
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setTab("pdf")}
          className={tab === "pdf" ? "active" : ""}
        >
          Loan PDF
        </motion.button>
      </motion.div>

      {/* Animated Calculator Section */}
      <div className="calculator-wrapper">
        <AnimatePresence mode="wait">
          {tab === "loan" && (
            <motion.div
              key="loan"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4 }}
            >
              <LoanCalculator />
            </motion.div>
          )}

          {tab === "insurance" && (
            <motion.div
              key="insurance"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
            >
              <InsuranceCalculator />
            </motion.div>
          )}

          {tab === "pdf" && (
            <motion.div
              key="pdf"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <LoanCalculatorPDF />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default App;
