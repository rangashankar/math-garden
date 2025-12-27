import React from "react";

export default function Home({
  onSelectModule,
  settings,
  onToggleParent,
  onToggleSound,
  progress,
}) {
  return (
    <div className="screen">
      <h1 className="title">Math Garden</h1>
      <p className="subtitle">Choose a calm, friendly activity</p>

      <div className="card-grid">
        <button className="big-button" onClick={() => onSelectModule("counting")}>
          Counting Practice
        </button>
        <button className="big-button" onClick={() => onSelectModule("addition")}>
          Addition Practice
        </button>
        <button
          className="big-button"
          onClick={() => onSelectModule("subtraction")}
        >
          Subtraction Practice
        </button>
      </div>

      <div className="parent-panel">
        <p className="panel-title">Parent Settings</p>
        <label className="toggle">
          <input
            type="checkbox"
            checked={settings.easyMode}
            onChange={onToggleParent}
          />
          Easy Mode (fewer answer choices)
        </label>
        <label className="toggle">
          <input
            type="checkbox"
            checked={settings.soundOn}
            onChange={onToggleSound}
          />
          Sound (off by default)
        </label>
        <div className="progress">
          Progress: Counting {progress.counting}, Addition {progress.addition},
          Subtraction {progress.subtraction}
        </div>
      </div>
    </div>
  );
}
