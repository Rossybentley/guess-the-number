"use script";

let secretNumber = Math.trunc(Math.random() * 25) + 1;
let score = 25;
let highscore = 0;

document.getElementById("checkBtn").addEventListener("click", function () {
  const guess = Number(document.getElementById("guess").value);
  const message = document.getElementById("message");

  if (!guess || guess < 1 || guess > 25) {
    message.textContent = "please enter a valid number between 1 and 25!";
  } else if (guess === secretNumber) {
    message.textContent = "Congratulations! You guessed the right number!";
    if (score > highscore) {
      highscore = score;
      document.getElementById("highscore").textContent = highscore;
    }
  } else {
    if (score > 1) {
      message.textContent =
        guess > secretNumber ? "Too high! 😬" : "Too low! 😬";
      score--;
      document.getElementById("score").textContent = score;
    } else {
      message.textContent = "You lost the game! 😢";
      document.getElementById("score").textContent = 0;
    }
  }
});

document.getElementById("resetBtn").addEventListener("click", function () {
  score = 25;
  secretNumber = Math.trunc(Math.random() * 25) + 1;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Start guessing...";
  document.getElementById("guess").value = "";
});
