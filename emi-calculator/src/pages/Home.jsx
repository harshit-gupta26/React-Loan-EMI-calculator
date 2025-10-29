import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="flex flex-col items-center justify-center h-[80vh] text-center">
    <h1 className="text-3xl font-bold mb-6 text-blue-400">Welcome to FinCalc</h1>
    <p className="text-gray-300 mb-8">
      Choose a calculator to get started.
    </p>
    <div className="space-x-4">
      <Link
        to="/loan"
        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg transition"
      >
        Loan Calculator
      </Link>
      <Link
        to="/insurance"
        className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg transition"
      >
        Insurance Calculator
      </Link>
    </div>
  </div>
);

export default Home;
