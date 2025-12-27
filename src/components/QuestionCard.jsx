import React from "react";

export default function QuestionCard({ title, children }) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      {/* Centered visuals keep layout predictable and calm */}
      <div className="card-content">{children}</div>
    </div>
  );
}
