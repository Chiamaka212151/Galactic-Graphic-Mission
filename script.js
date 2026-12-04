// VARIABLES:
// Gets the canvas element and its 2D drawing tool
const canvas = document.getElementById("gameGrid");
const ctx = canvas.getContext("2d");

// Stores the missions from your presentation slides
const missions = [
  { shipX: 0, shipY: -7, alienX: 3, alienY: -3, equation: "4/3x-7" },
  { shipX: 0, shipY: -4, alienX: 4, alienY: -7, equation: "-3/4x-4" },
  { shipX: 0, shipY: 3, alienX: 2, alienY: -8, equation: "-11/2x+3" },
  { shipX: 0, shipY: 6, alienX: 3, alienY: 2, equation: "-4/3x+6" }
];

// Tracks which mission the player is currently on (0 = first mission)
let currentMission = 0;

// FUNCTION:
// Converts graph coordinates (-9 to 9) into pixel positions on the canvas
function toPixelX(x) {
  return 225 + (x * 22);
}

function toPixelY(y) {
  return 225 - (y * 22);
}

// FUNCTION:
// Draws the coordinate grid, axes, numbers, spaceship, and alien
function drawMission() {
  // Clears the canvas before drawing
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draws the light blue grid lines from -9 to 9
  ctx.strokeStyle = "#2b3a67";
  ctx.lineWidth = 1;
  for (let i = -9; i <= 9; i++) {
    // Vertical grid lines
    ctx.beginPath();
    ctx.moveTo(toPixelX(i), toPixelY(9));
    ctx.lineTo(toPixelX(i), toPixelY(-9));
    ctx.stroke();

    // Horizontal grid lines
    ctx.beginPath();
    ctx.moveTo(toPixelX(-9), toPixelY(i));
    ctx.lineTo(toPixelX(9), toPixelY(i));
    ctx.stroke();
  }

  // Draws the main white x and y axes
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  // X-axis
  ctx.beginPath();
  ctx.moveTo(toPixelX(-9), toPixelY(0));
  ctx.lineTo(toPixelX(9), toPixelY(0));
  ctx.stroke();
  // Y-axis
  ctx.beginPath();
  ctx.moveTo(toPixelX(0), toPixelY(9));
  ctx.lineTo(toPixelX(0), toPixelY(-9));
  ctx.stroke();

  // Draws the orange axis numbers (-9 to 9)
  ctx.fillStyle = "#ff8c00";
  ctx.font = "12px Arial";
  ctx.textAlign = "center";
  for (let i = -9; i <= 9; i++) {
    if (i !== 0) {
      ctx.fillText(i, toPixelX(i), toPixelY(0) + 15);
      ctx.fillText(i, toPixelX(0) - 14, toPixelY(i) + 4);
    }
  }

  // Gets the current mission's coordinates
  let mission = missions[currentMission];

  // Draws the Spaceship (🚀) at the y-intercept
  ctx.font = "22px Arial";
  ctx.fillText("🚀", toPixelX(mission.shipX), toPixelY(mission.shipY) + 7);

  // Draws the Alien UFO (🛸) at the target point
  ctx.fillText("🛸", toPixelX(mission.alienX), toPixelY(mission.alienY) + 7);
}

// OUTPUT:
// Runs the function to draw the first mission when the page loads
drawMission();

// VARIABLES:
// Gets the input box, button, and feedback paragraph from index.html
const equationInput = document.getElementById("equationInput");
const fireBtn = document.getElementById("fireBtn");
const feedbackMessage = document.getElementById("feedbackMessage");

// FUNCTION:
// Draws a glowing laser line across the entire -9 to 9 grid using y = mx + b
function drawLaser() {
  // Gets the current mission's spaceship and alien coordinates
  let mission = missions[currentMission];

  // Calculates the slope (rise / run) and y-intercept (b)
  let slope = (mission.alienY - mission.shipY) / (mission.alienX - mission.shipX);
  let yIntercept = mission.shipY;

  // Calculates the y-values at the left edge (x = -9) and right edge (x = 9)
  let startY = slope * -9 + yIntercept;
  let endY = slope * 9 + yIntercept;

  // Keeps the laser line clipped inside the -9 to 9 grid box
  ctx.save();
  ctx.beginPath();
  ctx.rect(toPixelX(-9), toPixelY(9), toPixelX(9) - toPixelX(-9), toPixelY(-9) - toPixelY(9));
  ctx.clip();

  // Sets the laser color and thickness
  ctx.strokeStyle = "#00ff88";
  ctx.lineWidth = 4;

  // Draws the full line from x = -9 to x = 9
  ctx.beginPath();
  ctx.moveTo(toPixelX(-9), toPixelY(startY));
  ctx.lineTo(toPixelX(9), toPixelY(endY));
  ctx.stroke();
  ctx.restore();
}

// FUNCTION:
// Checks the player's equation when the Fire Laser button is clicked
function checkAnswer() {
  // Gets what the user typed, removes extra spaces, and makes 'X' lowercase
  let playerAnswer = equationInput.value.replace(/\s+/g, "").toLowerCase();

  // Gets the correct equation for the current mission
  let correctAnswer = missions[currentMission].equation;

  // CONDITIONAL:
  // Compares the player's answer to the correct answer
  if (playerAnswer === correctAnswer) {
    feedbackMessage.textContent = "Direct hit! Alien defeated!";
    feedbackMessage.style.color = "#00ff88";

    // Draws the laser beam hitting the alien before advancing
    drawLaser();

    // Moves to the next mission in the array
    currentMission++;

    // Checks if there are still missions left
    if (currentMission < missions.length) {
      // Clears the input box and draws the next mission after 1.5 seconds
      equationInput.value = "";
      setTimeout(drawMission, 1500);
    } else {
      feedbackMessage.textContent = "Mission Complete! You stopped the alien invasion!";
    }
  } else {
    feedbackMessage.textContent = "Missed! Check your slope (rise/run) and y-intercept.";
    feedbackMessage.style.color = "#ff4d4d";
  }
}

// EVENT LISTENER:
// Runs the checkAnswer function whenever the player clicks Fire Laser
fireBtn.addEventListener("click", checkAnswer);
// VARIABLES:
// Gets the briefing screen, game container, and Start Mission button
const briefingScreen = document.getElementById("briefingScreen");
const gameContainer = document.getElementById("gameContainer");
const startMissionBtn = document.getElementById("startMissionBtn");

// FUNCTION:
// Hides the Mission Briefing screen and reveals the coordinate grid game
function startMission() {
  briefingScreen.style.display = "none";
  gameContainer.style.display = "block";
}

// EVENT LISTENER:
// Runs startMission when the player clicks Start Mission
startMissionBtn.addEventListener("click", startMission);
