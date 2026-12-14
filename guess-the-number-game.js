const numInput = document.querySelector(".num-input");
const guessBtn = document.getElementById("submitBtn");
const moveNum = document.getElementById("moves");
const genBtn = document.getElementById("generateBtn");
const finalResult = document.querySelector(".number-shadow");
const roundNum = document.querySelector(".round-number");
const message = document.getElementById("message");
const winsNum = document.querySelector(".win-count");
const failedNum = document.querySelector(".fail-count");

let input = numInput;
let randomNum = Math.floor(Math.random() * 100 + 1);;
let moves = 0;
let round = 1;
let score = {
  wins : 0,
  failed : 0
};

guessBtn.addEventListener('click', () => {
  guessNumber();
});

function generateNewNumber() {
  randomNum = Math.floor(Math.random() * 100 + 1);

  if(numInput.classList.contains("num-input-pointless") ||
    guessBtn.classList.contains("submitBtnPointless")) {
      numInput.classList.remove("num-input-pointless");
      guessBtn.classList.remove("submitBtnPointless");
  }

  moves = 0;
  round++;
  roundNum.innerHTML = round;
  moveNum.innerHTML = moves;
  message.innerHTML = "";
  finalResult.innerHTML = "?";
}

genBtn.addEventListener('click', () => {
  generateNewNumber();
});

function guessNumber() {
  if(input.value <= 0 || input.value > 100 || input.value === "") {
    message.innerHTML = "Please enter between 1-100";
    message.style.color = "red";
  }else {
    const guess = Number(input.value);

    if(!Number.isInteger(guess)) {
      message.innerHTML = "Please enter a whole number";
      message.style.color = "red";
    }else {
      moves++;

      if(guess !== randomNum) {
        if(guess < randomNum) {
          message.innerHTML = "Enter a higher number";
          message.style.color = "blue";
        }else {
          message.innerHTML = "Enter a Lower number";
          message.style.color = "blue";
        }
      }else {
        message.innerHTML = "Congrates! you found it";
        message.style.color = "green";
        finalResult.innerHTML = randomNum;
        score.wins++;
        winsNum.innerHTML = score.wins;
      }

      moveNum.innerHTML = moves;

      if(moves === 7 && guess !== randomNum) {
        message.innerHTML = "Limit reached, Out of moves!";
        message.style.color = "red";
        numInput.classList.add("num-input-pointless");
        guessBtn.classList.add("submitBtnPointless");
        score.failed++;
        failedNum.innerHTML = score.failed;
      }

      if(guess === randomNum) {
        numInput.classList.add("num-input-pointless");
        guessBtn.classList.add("submitBtnPointless");
      }
    }
  };

  input.value = "";
};

numInput.addEventListener('keydown', (e) => {
  if(e.key === "Enter") {
    guessNumber();
  };
});

document.body.addEventListener('keydown', (e) => {
  if(e.altKey && (e.key === "n" || e.key === "N")) {
    generateNewNumber();
  }
})