const allClear = document.querySelector(".key-clear");
const clear = document.querySelector(".key-delete");
const equalKey = document.querySelector(".key-equals");
const displayExp = document.querySelector(".display-expression");
const display = document.querySelector(".display-value");

function scrollDisplayToEnd() {
  display.scrollLeft = display.scrollWidth;
}

function toCalculationExpression(value) {
  return value.replace(/[×÷]/g, (operator) => ({ '×': '*', '÷': '/' })[operator]);
}

function toDisplayExpression(value) {
  return value.replace(/[*/]/g, (operator) => ({ '*': '×', '/': '÷' })[operator]);
}

function KeyEvent(key) {
  display.value += toDisplayExpression(key);
  try {
    displayExp.textContent = toDisplayExpression(String(eval(toCalculationExpression(display.value))));
  } catch {
    displayExp.textContent = '';
  }
  scrollDisplayToEnd();
};

allClear.addEventListener('click',() => { 
  display.value = '';
  displayExp.innerHTML = '0';
  scrollDisplayToEnd();
});

clear.addEventListener('click', () => {
  display.value = display.value.slice(0, -1);
  scrollDisplayToEnd();
})
equalKey.addEventListener('click', () => {
  calculation();
});

function takePercent() {
  try {
    if(display.value === '') {
      errorCatching();
      return;
    }

    const percentValue = eval(toCalculationExpression(display.value)) / 100;

    if(!Number.isFinite(percentValue)) {
      errorCatching();
      return;
    }

    display.value = toDisplayExpression(String(percentValue));
    displayExp.textContent = display.value;
    display.classList.remove("display-error");
    display.classList.add("display-value");
    scrollDisplayToEnd();
  }catch {
    errorCatching();
  }
}

function calculation() {
  try {
    if(display.value === '') {
      return;
    }else {
      display.value = toDisplayExpression(String(eval(toCalculationExpression(display.value))));
      display.classList.remove("display-error");
      display.classList.add("display-value");
      scrollDisplayToEnd();
    }
  }catch {
    errorCatching();
  }
};

function errorCatching() {
  display.classList.add("display-error");
  display.classList.remove("display-value");
  display.value = "Error expected";
  scrollDisplayToEnd();
  document.querySelectorAll("button").forEach((btn) => {
      btn.style.pointerEvents = "none";
    });
  setTimeout(() => {
    display.classList.remove("display-error");
    display.classList.add("display-value");
    display.value = '';
    scrollDisplayToEnd();
    document.querySelectorAll("button").forEach((btn) => {
      btn.style.pointerEvents = "all";
    });
  }, 2000);
}

function keyShortcuts(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) {
    return;
  }

  const key = e.key;

  if (/^[0-9.]$/.test(key)) {
    e.preventDefault();
    KeyEvent(key);
  } else if (['+', '-', '*', '/'].includes(key)) {
    e.preventDefault();
    KeyEvent(key);
  } else if (key === '%') {
    e.preventDefault();
    takePercent();
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    calculation();
  } else if (key === 'Backspace' || key === 'Delete') {
    e.preventDefault();
    clear.click();
  } else if (key === 'Escape' || key.toLowerCase() === 'c') {
    e.preventDefault();
    allClear.click();
  }
}

document.addEventListener('keydown', keyShortcuts);