const screen = document.getElementById('screen');
const buttons = document.querySelectorAll('.btn');
const themeToggle = document.getElementById('themeToggle');
let currentValue = '0';
let previousValue = null;
let operation = null;
let shouldResetScreen = false;

function updateScreen() {
  screen.textContent = currentValue;
}

function appendNumber(number) {
  if (shouldResetScreen) {
    currentValue = '';
    shouldResetScreen = false;
  }
  if (number === '.' && currentValue.includes('.')) return;
  currentValue = currentValue === '0' && number !== '.' ? number : currentValue + number;
}

function setOperation(op) {
  if (operation !== null) calculate();
  previousValue = currentValue;
  operation = op;
  shouldResetScreen = true;
}

function calculate() {
  if (operation === null || shouldResetScreen) return;
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  if (isNaN(prev) || isNaN(current)) return;
  let result = 0;
  switch (operation) {
    case 'add': result = prev + current; break;
    case 'subtract': result = prev - current; break;
    case 'multiply': result = prev * current; break;
    case 'divide': result = current === 0 ? 'Error' : prev / current; break;
    default: return;
  }
  currentValue = sanitizeResult(result);
  operation = null;
  shouldResetScreen = true;
}

function sanitizeResult(value) {
  if (value === 'Error') return value;
  const stringValue = value.toString();
  return stringValue.length > 12 ? parseFloat(value.toPrecision(12)).toString() : stringValue;
}

function clearCalculator() {
  currentValue = '0';
  previousValue = null;
  operation = null;
  shouldResetScreen = false;
}

function deleteLastDigit() {
  if (shouldResetScreen || currentValue.length === 1) {
    currentValue = '0';
    shouldResetScreen = false;
    return;
  }
  currentValue = currentValue.slice(0, -1);
}

function negateValue() {
  if (currentValue === '0') return;
  currentValue = currentValue.startsWith('-') ? currentValue.slice(1) : '-' + currentValue;
}

function percentValue() {
  currentValue = (parseFloat(currentValue) / 100).toString();
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    button.classList.add('tap');
    setTimeout(() => button.classList.remove('tap'), 120);

    if (value) {
      appendNumber(value);
      updateScreen();
      return;
    }

    if (action) {
      switch (action) {
        case 'clear': clearCalculator(); break;
        case 'negate': negateValue(); break;
        case 'percent': percentValue(); break;
        case 'equals': calculate(); break;
        default: setOperation(action); break;
      }
      updateScreen();
    }
  });
});

window.addEventListener('keydown', (event) => {
  const key = event.key;
  const numberKeys = '0123456789.';
  const operatorKeys = {
    '+': 'add',
    '-': 'subtract',
    '*': 'multiply',
    '/': 'divide',
  };

  if (numberKeys.includes(key)) {
    event.preventDefault();
    appendNumber(key);
    updateScreen();
    return;
  }

  if (operatorKeys[key]) {
    event.preventDefault();
    setOperation(operatorKeys[key]);
    updateScreen();
    return;
  }

  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculate();
    updateScreen();
    return;
  }

  if (key === 'Backspace') {
    event.preventDefault();
    deleteLastDigit();
    updateScreen();
    return;
  }

  if (key === 'Escape' || key.toLowerCase() === 'c') {
    event.preventDefault();
    clearCalculator();
    updateScreen();
  }
});

themeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark', themeToggle.checked);
});

updateScreen();
