export function createChime() {
  const audio = new Audio("/sounds/chime.wav");
  audio.preload = "auto";
  audio.volume = 0.35;
  return audio;
}

export function playChime(audio) {
  if (!audio) return;
  // Restart playback so it feels consistent each time.
  audio.currentTime = 0;
  void audio.play();
}
