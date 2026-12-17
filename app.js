const add = (num1, num2) => num1 + num2;
const subtract = (num1, num2) => num1 - num2;
const multiply = (num1, num2) => num1 * num2;
const divide = (num1, num2) => num1 / num2;

let firstNumber = 0;
let operator = '';
let secondNumber = 0;

function operate(op, fn, sn) {
  if (op === '+') {
    return add(fn, sn);
  } else if (op === '-') {
    return subtract(fn, sn);
  } else if (op === '*') {
    return multiply(fn, sn);
  } else if (op === '/') {
    return divide(fn, sn);
  }
}
