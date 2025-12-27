import React from "react";

export default function AnswerButtons({ answers, onSelect }) {
  return (
    <div className="answer-row">
      {answers.map((value) => (
        <button
          key={value}
          className="answer-button"
          onClick={() => onSelect(value)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
