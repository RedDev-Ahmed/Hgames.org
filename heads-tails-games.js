const headsBtn = document.querySelector(".heads");
const tailsBtn = document.querySelector(".tails");
const winScore = document.querySelector(".losses-score-blank");
const lossScore = document.querySelector(".wins-score-blank");
const resetBtn = document.querySelector(".reset-score");
const message = document.querySelector(".message");
const coin = document.querySelector(".coin");
const coinInner = document.querySelector(".coin-inner");

let playerChoice;
let guess;
let coinRotation = 0;
let score = JSON.parse(localStorage.getItem("gameScore")) || { 
  wins: 0,
  losses: 0 
};

winScore.innerHTML = score.wins;
lossScore.innerHTML = score.losses;

function storedScore() {
  localStorage.setItem("gameScore", JSON.stringify(score));
}

function randomMove() {
  let randomNum = Math.random();

  if(randomNum >= 0 && randomNum < 1 / 2) {
    guess = "Heads";
  }else {
    guess = "Tails";
  }
};

function scoreIncrement() {
  if(guess !== playerChoice) {
    score.wins++;
    storedScore();
    setTimeout(() => {
      winScore.classList.add("score-increment-animate");
      setTimeout(() => {
        winScore.classList.remove("score-increment-animate");
      }, 700);
      winScore.innerHTML = score.wins;
      message.innerHTML = `ooh! your bad, ${guess}`;
    }, 2700);
  }else {
    score.losses++;
    storedScore();
    setTimeout(() => {
      lossScore.classList.add("score-increment-animate");
      setTimeout(() => {
        lossScore.classList.remove("score-increment-animate");
      }, 700);
      lossScore.innerHTML = score.losses;
      message.innerHTML = `Great, You call ${guess}`;
    }, 2700);
  }
};

function playerMove(choice) {
  randomMove();
  playerChoice = choice;

  const desiredAngle = guess === "Heads" ? 0 : 180;
  const currentAngle = ((coinRotation % 360) + 360) % 360;
  const distanceToFace = (desiredAngle - currentAngle + 360) % 360;

  coinRotation += (3600 - 360 * 3) + distanceToFace;
  coinInner.style.transform = `rotateY(${coinRotation}deg)`;
  coin.classList.add("coin-transform-animate");
  setTimeout(() => {
    coin.classList.remove("coin-transform-animate");
  }, 2800);
  actionBtnFade();
  scoreIncrement();
}

headsBtn.addEventListener('click', () => {
  playerMove("Heads");
});

tailsBtn.addEventListener('click', () => {
  playerMove("Tails");
});

function resetScore() {
  score.wins = 0;
  score.losses = 0;
  storedScore();
  
  winScore.innerHTML = score.wins;
  lossScore.innerHTML = score.losses;
};

resetBtn.addEventListener('click', () => {
  resetScore();
});

function actionBtnFade() {
  headsBtn.classList.add("heads-btn-fade");
  tailsBtn.classList.add("tails-btn-fade");

  setTimeout(() => {
    headsBtn.classList.remove("heads-btn-fade");
    tailsBtn.classList.remove("tails-btn-fade");
  }, 2800);
};

document.body.addEventListener('keydown', (e) => {
  if(e.key === "h" || e.key === "H") {
    playerMove("Heads");
  }

  if(e.key === "t" || e.key === "T") {
    playerMove("Tails");
  }

  if(e.altKey && (e.key === "x" || e.key === "X")) {
    resetScore();
  }
})
