import React from "react";

export default function ResultCard({ title, value, details }) {
  return (
    <div className="result-card">
      <h3>{title}</h3>
      <h1>{value}</h1>
      <p>{details}</p>
    </div>
  );
}
