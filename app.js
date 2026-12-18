const add = (num1, num2) => num1 + num2;
const subtract = (num1, num2) => num1 - num2;
const multiply = (num1, num2) => num1 * num2;
const divide = (num1, num2) => num1 / num2;

let firstNumber = '';
let operator = '';
let secondNumber = '';

function operate(op, fn, sn) {
  if (op === '+') {
    return add(fn, sn);
  } else if (op === '-') {
    return subtract(fn, sn);
  } else if (op === '*') {
    return multiply(fn, sn);
  } else if (op === '/') {
    return divide(fn, sn);
  } else {
    return null;
  }
}

const display = document.querySelector('.display');

function updateDisplay(number) {
  if (operator === '') {
    firstNumber += number;
    display.textContent = firstNumber;
  }
}

document.querySelectorAll('.digit').forEach((btn) => {
  btn.addEventListener('click', () => updateDisplay(btn.textContent));
});
