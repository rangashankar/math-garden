import React, { useEffect, useMemo, useState } from "react";
import Home from "./screens/Home";
import CountingModule from "./modules/CountingModule";
import AdditionModule from "./modules/AdditionModule";
import SubtractionModule from "./modules/SubtractionModule";
import { loadJSON, saveJSON, STORAGE_KEYS } from "./utils/storage";
import { createChime, playChime } from "./utils/sound";
import "./styles.css";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [settings, setSettings] = useState(
    loadJSON(STORAGE_KEYS.settings, { easyMode: true, soundOn: false })
  );
  const [progress, setProgress] = useState(() => {
    const defaults = { counting: 0, addition: 0, subtraction: 0 };
    const stored = loadJSON(STORAGE_KEYS.progress, defaults);
    return { ...defaults, ...stored };
  });
  const chime = useMemo(() => createChime(), []);

  useEffect(() => {
    // Persist settings locally so the experience is stable between sessions.
    saveJSON(STORAGE_KEYS.settings, settings);
  }, [settings]);

  useEffect(() => {
    // Progress stays on-device only; no network calls.
    saveJSON(STORAGE_KEYS.progress, progress);
  }, [progress]);

  function handleProgress(module) {
    setProgress((p) => ({ ...p, [module]: p[module] + 1 }));
  }

  function toggleParentSetting() {
    setSettings((s) => ({ ...s, easyMode: !s.easyMode }));
  }

  function toggleSound() {
    setSettings((s) => ({ ...s, soundOn: !s.soundOn }));
  }

  function handleCorrectSound() {
    if (settings.soundOn) {
      playChime(chime);
    }
  }

  return (
    <main className="app">
      {screen === "home" && (
        <Home
          onSelectModule={setScreen}
          settings={settings}
          onToggleParent={toggleParentSetting}
          onToggleSound={toggleSound}
          progress={progress}
        />
      )}

      {screen === "counting" && (
        <CountingModule
          settings={settings}
          onDone={() => setScreen("home")}
          onProgress={handleProgress}
          onCorrect={handleCorrectSound}
          progress={progress}
        />
      )}

      {screen === "addition" && (
        <AdditionModule
          settings={settings}
          onDone={() => setScreen("home")}
          onProgress={handleProgress}
          onCorrect={handleCorrectSound}
          progress={progress}
        />
      )}

      {screen === "subtraction" && (
        <SubtractionModule
          settings={settings}
          onDone={() => setScreen("home")}
          onProgress={handleProgress}
          onCorrect={handleCorrectSound}
          progress={progress}
        />
      )}
    </main>
  );
}
