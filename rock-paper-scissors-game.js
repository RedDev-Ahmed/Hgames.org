const rockBtn = document.querySelector(".rock-btn");
const paperBtn = document.querySelector(".paper-btn");
const scissorBtn = document.querySelector(".scissor-btn");
const winScore = document.querySelector(".wins");
const lossScore = document.querySelector(".losses");
const tieScore = document.querySelector(".ties");
const resetScore = document.querySelector(".reset-score");
const leftHand = document.querySelector(".left-hand-sign");
const rightHand = document.querySelector(".right-hand-sign");
const round = document.querySelector(".round-count");
const playerName = document.querySelector(".player-name");

let roundCount = 1 || JSON.parse(localStorage.getItem('gameRound'));
playerName.innerHTML = localStorage.getItem('playerName') || "PLAYER 1";

let botMove;
let playerMove;
let score = JSON.parse(localStorage.getItem('gameScore')) || {
  wins : 0,
  losses : 0,
  ties : 0
};

playerName.addEventListener('click', () => {
  const name = prompt("Enter your name: ", playerName.innerHTML);
  if (name && name.trim()) {
    playerName.innerHTML = name.trim();
    localStorage.setItem('playerName', playerName.innerHTML);
  }
});

function displayScore() {
  winScore.innerHTML = score.wins;
  lossScore.innerHTML = score.losses;
  tieScore.innerHTML = score.ties;
  round.innerHTML = roundCount;
};

function saveScore() {
  localStorage.setItem('gameScore', JSON.stringify(score));
  localStorage.setItem('gameRound', JSON.stringify(roundCount));
}

displayScore();

playerTurn();

function botTurn() {
  let randomMove = Math.random();

  if(randomMove >= 0 && randomMove < 1/3) {
    botMove = "Rock";
  }else if(randomMove >= 1/3 && randomMove < 2/3) {
    botMove = "Paper";
  }else {
    botMove = "Scissors";
  }

  return botMove;
};

function playerTurn() {
  rockBtn.addEventListener('click', () => {
    rockEvent();
  });

  paperBtn.addEventListener('click', () => {
    paperEvent();
  });

  scissorBtn.addEventListener('click', () => {
    scissorEvent();
  });

  return playerMove;
};

function rockEvent() {
    roundCount++;
    fadeInButtons();
    botTurn();
    defaultHands()
    playerMove = "Rock";
    handsAnimationAdd()
    playerRockMove();
};

function paperEvent() {
    roundCount++;
    fadeInButtons();
    botTurn();
    defaultHands()
    playerMove = "Paper";
    handsAnimationAdd()
    playerPaperMove();
};

function scissorEvent() {
    roundCount++;
    fadeInButtons();
    botTurn();
    defaultHands()
    playerMove = "Scissors";
    handsAnimationAdd()
    playerScissorMove();
};

function playerRockMove() {
  if(playerMove === botMove) {
    score.ties++;
    saveScore();
    setTimeout(() => {
      tieScore.innerHTML = score.ties;
      handsAnimationRemove();
      defaultHands();
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      tieScore.classList.add("ties-animate");
    }, 1400);

    setTimeout(() => {
      tieScore.classList.remove("ties-animate");
    }, 2100);
  }else if(botMove === "Paper") {
    score.losses++;
    saveScore();
    setTimeout(() => {
      lossScore.innerHTML = score.losses;
      handsAnimationRemove();
      rightHand.src = "images/rock-hand-sign.jpg";
      leftHand.src = "images/paper-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      lossScore.classList.add("losses-animate");
    }, 1400);

    setTimeout(() => {
      lossScore.classList.remove("losses-animate");
    }, 2100);
  }else {
    score.wins++;
    saveScore();
    setTimeout(() => {
      winScore.innerHTML = score.wins;
      handsAnimationRemove();
      rightHand.src = "images/rock-hand-sign.jpg";
      leftHand.src = "images/scissor-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      winScore.classList.add("wins-animate");
    }, 1400);

    setTimeout(() => {
      winScore.classList.remove("wins-animate");
    }, 2100);
  }
};

function playerPaperMove() {
  if(playerMove === botMove) {
    score.ties++;
    saveScore();
    setTimeout(() => {
      tieScore.innerHTML = score.ties;
      handsAnimationRemove();
      rightHand.src = "images/paper-hand-sign.jpg";
      leftHand.src = "images/paper-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      tieScore.classList.add("ties-animate");
    }, 1400);

    setTimeout(() => {
      tieScore.classList.remove("ties-animate");
    }, 2100);
  }else if(botMove === "Rock") {
    score.wins++;
    saveScore();
    setTimeout(() => {
      winScore.innerHTML = score.wins;
      handsAnimationRemove();
      rightHand.src = "images/paper-hand-sign.jpg";
      leftHand.src = "images/rock-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      winScore.classList.add("wins-animate");
    }, 1400);

    setTimeout(() => {
      winScore.classList.remove("wins-animate");
    }, 2100);
  }else {
    score.losses++;
    saveScore();
    setTimeout(() => {
      lossScore.innerHTML = score.losses;
      handsAnimationRemove();
      rightHand.src = "images/paper-hand-sign.jpg";
      leftHand.src = "images/scissor-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      lossScore.classList.add("losses-animate");
    }, 1400);

    setTimeout(() => {
      lossScore.classList.remove("losses-animate");
    }, 2100);
  }
};

function playerScissorMove() {
  if(playerMove === botMove) {
    score.ties++;
    saveScore();
    setTimeout(() => {
      tieScore.innerHTML = score.ties;
      handsAnimationRemove();
      rightHand.src = "images/scissor-hand-sign.jpg";
      leftHand.src = "images/scissor-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      tieScore.classList.add("ties-animate");
    }, 1400);

    setTimeout(() => {
      tieScore.classList.remove("ties-animate");
    }, 2100);
  }else if(botMove === "Paper") {
    score.wins++;
    saveScore();
    setTimeout(() => {
      winScore.innerHTML = score.wins;
      handsAnimationRemove();
      rightHand.src = "images/scissor-hand-sign.jpg";
      leftHand.src = "images/paper-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      winScore.classList.add("wins-animate");
    }, 1400);

    setTimeout(() => {
      winScore.classList.remove("wins-animate");
    }, 2100);
  }else {
    score.losses++;
    saveScore();
    setTimeout(() => {
      lossScore.innerHTML = score.losses;
      handsAnimationRemove();
      rightHand.src = "images/scissor-hand-sign.jpg";
      leftHand.src = "images/rock-hand-sign.jpg";
      round.innerHTML = roundCount;
      fadeOutButtons();
    }, 1400);

    setTimeout(() => {
      lossScore.classList.add("losses-animate");
    }, 1400);

    setTimeout(() => {
      lossScore.classList.remove("losses-animate");
    }, 2100);
  }
};

resetScore.addEventListener('click', () => {
  resetGameScore();
});

function resetGameScore() {
  score.wins -= score.wins;
  score.losses -= score.losses;
  score.ties -= score.ties;
  roundCount -= roundCount;
  roundCount++;
  saveScore();

  tieScore.innerHTML = score.ties;
  winScore.innerHTML = score.wins;
  lossScore.innerHTML = score.losses;
  round.innerHTML = roundCount;
}

function fadeInButtons() {
  rockBtn.classList.add("move-option-pointless");
  paperBtn.classList.add("move-option-pointless");
  scissorBtn.classList.add("move-option-pointless");
}

function fadeOutButtons() {
  rockBtn.classList.remove("move-option-pointless");
  paperBtn.classList.remove("move-option-pointless");
  scissorBtn.classList.remove("move-option-pointless");
}

function handsAnimationAdd() {
  leftHand.classList.add("left-hand-sign-animate");
  rightHand.classList.add("right-hand-sign-animate");
};

function handsAnimationRemove() {
  leftHand.classList.remove("left-hand-sign-animate");
  rightHand.classList.remove("right-hand-sign-animate");
};

function defaultHands() {
  rightHand.src = "images/rock-hand-sign.jpg";
  leftHand.src = "images/rock-hand-sign.jpg";
};

document.body.addEventListener('keydown', (e) => {
  if(e.key === 'r' || e.key === 'R') {
    rockEvent();
  }

  if(e.key === 'p' || e.key === 'P') {
    paperEvent();
  }

  if(e.key === 's' || e.key === 'S') {
    scissorEvent();
  }

  if(e.altKey && (e.key === 'x' || e.key === 'X')) {
    resetGameScore();
  }
});