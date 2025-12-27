import React from "react";

export default function Feedback({ message }) {
  return (
    <div className="feedback" aria-live="polite">
      {/* Gentle feedback, no harsh colors */}
      {message}
    </div>
  );
}
