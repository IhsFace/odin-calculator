const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let operator = "";
let num1 = "";
let num2 = "";
let operatorClicked = false;
let result = false;

function add(num1, num2) {
  return String(num1 + num2);
}

function subtract(num1, num2) {
  return String(num1 - num2);
}

function multiply(num1, num2) {
  return String(num1 * num2);
}

function divide(num1, num2) {
  if (num2 === 0) return "Nice try";

  return String(num1 / num2);
}

function operate(operator, num1, num2) {
  if (operator === "plus") return add(num1, num2);
  if (operator === "minus") return subtract(num1, num2);
  if (operator === "times") return multiply(num1, num2);
  if (operator === "divide") return divide(num1, num2);
}

function calculate(operator, num1, num2) {
  if (!num1 && !num2) {
    return "0";
  }

  if (!num1 && num2) {
    return operate(operator, 0, Number(num2));
  }

  if (num1 && !num2) {
    return num1;
  }

  if (num1 && num2) {
    return operate(operator, Number(num1), Number(num2));
  }
}

function clearDisplay(display) {
  num1 = "";
  num2 = "";
  operator = "";
  operatorClicked = false;
  result = false;
  display.textContent = "";
}

function updateDisplay(display, num) {
  if (num.length > 8) {
    display.textContent = Number(num).toPrecision(4);
  } else {
    display.textContent = num;
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (num1 === "Nice try") {
      clearDisplay(display);
    }

    if (button.classList.contains("clear")) {
      clearDisplay(display);
    } else if (button.classList.contains("operator")) {
      result = false;

      if (num1 && num2) {
        num1 = calculate(operator, num1, num2);
        num2 = "";
        updateDisplay(display, num1);
      }

      operator = button.id;
      operatorClicked = true;
    } else if (button.classList.contains("digit")) {
      if (result) {
        clearDisplay(display);
      }

      if (!operatorClicked) {
        num1 += button.textContent;
        updateDisplay(display, num1);
      } else {
        num2 += button.textContent;
        updateDisplay(display, num2);
      }
    } else if (button.classList.contains("equals")) {
      num1 = calculate(operator, num1, num2);
      num2 = "";
      operator = "";
      operatorClicked = false;
      result = true;
      updateDisplay(display, num1);
    }
  });
});
