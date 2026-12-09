// Design Rescue settings. Change these without touching the game code.
window.DR_CONFIG = {
  // Paste the Google Apps Script web-app URL here once the score sheet is set up.
  // While empty, scores are kept safely on the device and sent later.
  SHEETS_URL: "https://script.google.com/macros/s/AKfycbzxAbynK-IJnqTZnjvMTBGATtzqUDDBsUL1kxRjUNJGn_zTyS02vBRsnm8DaHUpS7DC/exec",
  GAME_ID: "design-rescue-levels",
  GAME_NAME: "Design Rescue (Levels)",
  BOARD: "graphics", // which scoreboard this game belongs to
  // Stage times and difficulty for each class are set in js/bands.js.
  // Set to false to remove the Glitch character's lines (the game still works).
  SHOW_GLITCH: true,
  // Minimum time the loading screen stays up, so it never just flashes.
  LOADER_MIN_MS: 2600,
};
