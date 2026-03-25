let timer;
let interval;
let textToType = "";
let inputBox = document.getElementById("input-box");

// Passages
let passages = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing speed is a measure of efficiency.",
  "Practice makes perfect in typing skills.",
  "JavaScript powers interactive web applications."
];

// Get random passage
function getRandomPassage() {
  let randomIndex = Math.floor(Math.random() * passages.length);
  textToType = passages[randomIndex];
  document.getElementById("text-to-type").innerText = textToType;
}

// Start test
document.getElementById("start-btn").addEventListener("click", startTest);
document.getElementById("restart-btn").addEventListener("click", restartTest);

function startTest() {
  getRandomPassage();
  timer = parseInt(document.getElementById("duration").value);
  document.getElementById("timer").innerText = timer;
  inputBox.value = "";
  inputBox.disabled = false;
  inputBox.focus();
  interval = setInterval(updateTimer, 1000);
}

// Timer update
function updateTimer() {
  if (timer > 0) {
    timer--;
    document.getElementById("timer").innerText = timer;
  } else {
    clearInterval(interval);
    inputBox.disabled = true;
    calculateResults();
  }
}

// Real-time highlighting
inputBox.addEventListener("input", () => {
  let typedText = inputBox.value;
  let highlighted = "";
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === textToType[i]) {
      highlighted += `<span style="color:green">${typedText[i]}</span>`;
    } else {
      highlighted += `<span style="color:red">${typedText[i]}</span>`;
    }
  }
  document.getElementById("highlighted-text").innerHTML = highlighted;
});

// Calculate results
function calculateResults() {
  let typedText = inputBox.value.trim();
  let wordsTyped = typedText.split(/\s+/).filter(word => word !== "").length;
  let wpm = Math.round(wordsTyped / (parseInt(document.getElementById("duration").value) / 60));
  document.getElementById("wpm").innerText = wpm;

  let correctChars = 0;
  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === textToType[i]) correctChars++;
  }
  let accuracy = Math.round((correctChars / textToType.length) * 100);
  document.getElementById("accuracy").innerText = accuracy + "%";

  saveScore(wpm);
  showLeaderboard();
}

// Restart test
function restartTest() {
  clearInterval(interval);
  timer = parseInt(document.getElementById("duration").value);
  document.getElementById("timer").innerText = timer;
  document.getElementById("wpm").innerText = 0;
  document.getElementById("accuracy").innerText = "0%";
  inputBox.value = "";
  inputBox.disabled = true;
  document.getElementById("highlighted-text").innerHTML = "";
}

// Save scores with username
function saveScore(wpm) {
  let user = localStorage.getItem("loggedInUser") || "Guest";
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  scores.push({ user, wpm });
  scores.sort((a, b) => b.wpm - a.wpm);
  localStorage.setItem("scores", JSON.stringify(scores.slice(0, 5))); // keep top 5
}

// Show leaderboard
function showLeaderboard() {
  let scores = JSON.parse(localStorage.getItem("scores")) || [];
  let leaderboard = "<h3>Leaderboard</h3><ol>";
  scores.forEach(score => {
    leaderboard += `<li>${score.user}: ${score.wpm} WPM</li>`;
  });
  leaderboard += "</ol>";
  document.getElementById("leaderboard").innerHTML = leaderboard;
}

// Load leaderboard on page load
window.onload = function() {
  let user = localStorage.getItem("loggedInUser");
  if (!user) {
    alert("You must log in first!");
    window.location.href = "login.html";
  } else {
    showLeaderboard();
  }
};
