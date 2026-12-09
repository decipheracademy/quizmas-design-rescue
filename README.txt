DESIGN RESCUE (LEVELS)
Quizmas Season 3 · Game Hub · Graphic Design Track, Game 1

WHAT IS IN THIS FOLDER
  index.html        The game (open this page to play)
  dashboard/        Staff scores dashboard (password protected)
  js/config.js      Settings: score sheet link, Glitch on/off
  js/bands.js       Difficulty and times for each level
  css/, js/, fonts/, vendor/   Game files (do not rename)

PUT IT ONLINE (GITHUB + NETLIFY)
  1. Create an empty GitHub repository named quizmas-design-rescue-levels.
  2. Upload everything INSIDE this folder (not the folder itself).
  3. In Netlify: Add new site > Import an existing project > GitHub > pick the repository.
     Leave the build command and publish directory empty, then Deploy.
  The original game keeps its own link; this levels edition gets a new one.

LEVELS (the student picks their class on the entry screen)
  Starter   Basic 1-3   simplest words, fewest choices, most time, gentle marking
  Explorer  Basic 4-6   a little more to do, some hints, guided controls
  Designer  JSS 1-3     the original game
  Pro       SS 1-3      subtle problems, more choices, less time, no hints or meters, strict marking
  Within a band, the older class gets slightly less time (100%, 92%, 85%).
  All the difficulty settings are in js/bands.js.
  Every level is still marked out of 100. The class and level are saved with each score.

WHAT CHANGES BY LEVEL
  Spot:   Starter finds 2 mistakes (2 hints), Explorer 3 (1 hint), Designer 4 (1 hint),
          Pro 5 including a blurry low-quality picture (no hints, wrong taps cost more).
  Layout: marking gets stricter at each level; Pro's checklist does not tick itself.
  Final touch: Starter picks from 2 colour sets and 3 line-spacing buttons; Explorer gets a green
          "good zone" on the slider; Pro gets a tempting low-contrast palette and no readability meter.

CONNECT THE SCORE SHEET
  Already done: js/config.js contains the same score-sheet link as the other Quizmas games.
  Scores land in the "Scores" tab with the class and level in the Breakdown and Details columns.

GAME RULES
  3 stages: Spot the Problem (30 pts), Fix the Layout (40 pts), The Final Touch (30 pts). Total 100.
  Times depend on the level: Starter 90/180/100 s, Explorer 75/150/90 s, Designer 60/120/75 s, Pro 55/100/60 s. Every round counts (latest score on the scoreboard);
  Three flyer versions are given at random so neighbours cannot copy.

TESTING SWITCHES (for staff only)
  index.html?v=0, ?v=1, ?v=2   force flyer version (Carol Night, Talent Show, Toy Drive)
  index.html?fast=1            4-second stages, for quickly checking the flow

CREDITS
  Three.js (MIT), GSAP (GreenSock standard no-charge licence), SheetJS (Apache 2.0),
  fonts Baloo 2 and Nunito (SIL Open Font Licence), Mountains of Christmas (Apache 2.0).
  Glitch, flyer illustrations, sounds and music are original to this game.

SCOREBOARD AND CLASS (version 3)
- Students type their name and pick their class. There is no Quizmas ID.
- A student is "name + class", and the scoreboard shows each student's latest score.
- The results screen has a 🏆 Scoreboard button. It shows every position, with medals and badges.
- Projector view: open <your game link>/scoreboard/ on the big screen.
  It goes full screen, shows the top 3 on a podium and refreshes every 30 seconds.
- Staff dashboard (<your game link>/dashboard/, password from Code.gs) has switches:
  - hide or show each scoreboard;
  - reveal each Total (starts on "Results coming soon…").
- Needs Code.gs version 3 in the score sheet. See the setup guide.
