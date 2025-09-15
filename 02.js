// script.js
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function formatTime(ms) {
  const date = new Date(ms);
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  const seconds = String(date.getUTCSeconds()).padStart(2, '0');
  const milliseconds = String(date.getUTCMilliseconds()).padStart(3, '0');
  return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function startTimer() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);
  isRunning = true;
  startPauseBtn.textContent = "Pause";
}

function pauseTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  startPauseBtn.textContent = "Start";
}

function resetTimer() {
  pauseTimer();
  elapsedTime = 0;
  updateDisplay();
  laps.innerHTML = "";
}

function recordLap() {
  if (!isRunning) return;
  const lapTime = formatTime(elapsedTime);
  const lapItem = document.createElement("li");
  lapItem.textContent = `Lap: ${lapTime}`;
  laps.appendChild(lapItem);
}

startPauseBtn.addEventListener("click", () => {
  isRunning ? pauseTimer() : startTimer();
});

resetBtn.addEventListener("click", resetTimer);

lapBtn.addEventListener("click", recordLap);
