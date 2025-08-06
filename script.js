const display = document.getElementById("display");
const themeBtn = document.getElementById("theme-btn");
const body = document.body;

// Append values to the display with validation
function append(value) {
  const lastChar = display.value.slice(-1);

  // Prevent two operators in a row
  if (isOperator(lastChar) && isOperator(value)) return;

  // Prevent multiple dots in a number
  if (value === '.' && lastNumberContainsDot(display.value)) return;

  display.value += value;
}

// Check if a character is an operator
function isOperator(char) {
  return ['+', '-', '*', '/', '%'].includes(char);
}

// Prevent multiple decimals in the same number
function lastNumberContainsDot(expression) {
  const parts = expression.split(/[\+\-\*\/\%]/);
  return parts[parts.length - 1].includes('.');
}

// Calculate result 
function calculate() {
  try {
    let result = eval(display.value);
    if (result === Infinity || isNaN(result)) {
      display.value = "Error";
    } else {
      display.value = Number.isInteger(result) ? result : result.toFixed(3);
    }
  } catch (error) {
    display.value = "Error";
  }
}

// Square root validation
function squareRoot() {
  if (display.value === '') return;
  const value = parseFloat(display.value);
  if (isNaN(value) || value < 0) {
    display.value = "Invalid √";
  } else {
    const result = Math.sqrt(value);
    display.value = Number.isInteger(result) ? result : result.toFixed(3);
  }
}


// Clear the display
function clearDisplay() {
  display.value = '';
}

// Remove last character
function backspace() {
  display.value = display.value.slice(0, -1);
}

// Toggle light/dark theme
themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  themeBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});
