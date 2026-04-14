const GAME_DURATION_SECONDS = 20;
const HIGH_SCORE_STORAGE_KEY = "target-tap-high-score";

const startButton = document.getElementById("start-btn");
const gameArea = document.getElementById("game-area");
const target = document.getElementById("target");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("high-score");
const messageDisplay = document.getElementById("message");

let timerId = null;
let score = 0;
let timeRemaining = GAME_DURATION_SECONDS;
let gameRunning = false;
let highScore = Number.parseInt(localStorage.getItem(HIGH_SCORE_STORAGE_KEY), 10) || 0;

function updateStats() {
  timeDisplay.textContent = `${timeRemaining}s`;
  scoreDisplay.textContent = String(score);
  highScoreDisplay.textContent = String(highScore);
}

function randomPosition(max) {
  return Math.floor(Math.random() * max);
}

function placeTarget() {
  const areaWidth = gameArea.clientWidth;
  const areaHeight = gameArea.clientHeight;
  const targetWidth = target.offsetWidth;
  const targetHeight = target.offsetHeight;

  const left = randomPosition(Math.max(1, areaWidth - targetWidth));
  const top = randomPosition(Math.max(1, areaHeight - targetHeight));

  target.style.left = `${left}px`;
  target.style.top = `${top}px`;
}

function finishGame() {
  gameRunning = false;
  clearInterval(timerId);
  timerId = null;
  target.classList.add("hidden");
  startButton.disabled = false;

  if (score > highScore) {
    highScore = score;
    localStorage.setItem(HIGH_SCORE_STORAGE_KEY, String(highScore));
    messageDisplay.textContent = `Time up! New high score: ${score}.`;
  } else {
    messageDisplay.textContent = `Time up! Final score: ${score}.`;
  }

  updateStats();
}

function startGame() {
  score = 0;
  timeRemaining = GAME_DURATION_SECONDS;
  gameRunning = true;
  startButton.disabled = true;
  target.classList.remove("hidden");
  messageDisplay.textContent = "Tap the target! Misses subtract 1 point.";
  updateStats();
  placeTarget();

  timerId = setInterval(() => {
    timeRemaining -= 1;
    if (timeRemaining <= 0) {
      timeRemaining = 0;
      finishGame();
      return;
    }
    updateStats();
  }, 1000);
}

startButton.addEventListener("click", () => {
  if (!gameRunning) {
    startGame();
  }
});

target.addEventListener("click", (event) => {
  if (!gameRunning) {
    return;
  }
  event.stopPropagation();
  score += 1;
  updateStats();
  placeTarget();
});

gameArea.addEventListener("click", (event) => {
  if (!gameRunning || event.target === target) {
    return;
  }
  score = Math.max(0, score - 1);
  updateStats();
});

updateStats();
