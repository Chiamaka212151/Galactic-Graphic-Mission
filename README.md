# Galactic-Graphic-Mission
## Development Session — December 1, 2026

### Today's Goal
Set up the Galactic Graphic Mission web application and build the core user interface, coordinate grid, and equation input box based on the presentation design.

### Client Problem
Students need an engaging, interactive way to practice finding the slope and y-intercept from a graph and writing linear equations ($y = mx + b$).

### Developer Decisions
- **Choice:** Build the MVP using a `-9` to `9` HTML5 Canvas grid with spaceships at the y-intercept and alien UFOs at target coordinates, paired with an "Equation of the Line" input box.
- **Reason:** Matches the Galactic Graphic Mission slide design and delivers the core gameplay loop first.

### Work Completed
- Set up project files (`index.html`, `style.css`, `script.js`, and `README.md`).
- Built Feature 1: Application title and mission prompt with a dark space theme.
- Built Feature 2: `-9` to `9` coordinate grid with axis labels, spaceship (`🚀`), and alien UFO (`🛸`) targets.
- Built Feature 3: "Equation of the Line" input box (`y = `) and **Fire Laser** submit button.

### Features
- [x] Feature 0 — Project Setup
- [x] Feature 1 — Application Title & Mission Prompt
- [x] Feature 2 — Coordinate Grid & Targets
- [x] Feature 3 — Equation Input & Submit Button
- [ ] Feature 4 — Answer Checking & Level Progression

### Code Connection
**Concept:** HTML `id` attributes and CSS `#` ID selectors (`#equationBox`, `#gameGrid`).

**What it does:** Gives specific HTML elements unique names so CSS can style them and JavaScript can interact with them.

**My understanding:** [Add a quick 1-sentence note in your own words about how IDs or Canvas work!]

### Testing
**What I tested:** Opened `index.html` in Live Preview after each feature.

**Result:** Confirmed the space theme, `-9` to `9` coordinate grid, rocket/alien positions, and equation input box all display properly.

### Debugging
**Problem:** No major bugs reported.

**What I tried:** Tested layout and element visibility in Live Preview.

**Status:** Resolved.

### AI Assistance
Gemini helped review the presentation slides, break the MVP into features, and provide commented HTML, CSS, and JavaScript starter code for Features 0–3.

### Next Session
Build **Feature 4 — Answer Checking & Level Progression** in `script.js` so clicking **Fire Laser** checks the player's equation, draws feedback, and advances to the next alien mission.