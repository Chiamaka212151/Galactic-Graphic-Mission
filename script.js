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