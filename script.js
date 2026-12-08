const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let operator = "";
let num1 = "";
let num2 = "";
let operatorClicked = false;

function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  return num1 / num2;
}

function operate(operator, num1, num2) {
  if (operator === "+") return add(num1, num2);
  if (operator === "-") return subtract(num1, num2);
  if (operator === "*") return multiply(num1, num2);
  if (operator === "/") return divide(num1, num2);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("clear")) {
      num1 = "";
      num2 = "";
      operator = "";
      operatorClicked = false;
      display.textContent = "";
    } else if (button.classList.contains("operator")) {
      operator = button.textContent;
      operatorClicked = true;
    } else if (button.classList.length === 0) {
      if (!operatorClicked) {
        num1 += button.textContent;
        display.textContent = num1;
      } else {
        num2 += button.textContent;
        display.textContent = num2;
      }
    }
  });
});
