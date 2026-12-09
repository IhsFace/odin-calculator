const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");
const decimalButton = document.querySelector("#decimal");

const divideByZero = "Nice try";

let num1 = "";
let num2 = "";
let operator = "";
let state = "firstNumber";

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
  switch (operator) {
    case "plus":
      return add(num1, num2);
    case "minus":
      return subtract(num1, num2);
    case "times":
      return multiply(num1, num2);
    case "divide":
      return num2 === 0 ? null : divide(num1, num2);
  }
}

function calculate(operator, num1, num2) {
  if (!num1 || !num2) {
    return num1;
  }

  const answer = operate(operator, Number(num1), Number(num2));
  return answer === null ? divideByZero : String(answer);
}

function clearDisplay(display) {
  num1 = "";
  num2 = "";
  operator = "";
  state = "firstNumber";
  display.textContent = "";
  decimalButton.disabled = false;
}

function updateDisplay(display, value) {
  if (value.length > 8) {
    display.textContent = Number(value).toPrecision(4);
  } else {
    display.textContent = value;
  }

  const currentNumber = state === "firstNumber" ? num1 : num2;
  decimalButton.disabled = currentNumber.includes(".");
}

function handleOperator(newOperator) {
  if (num1 && num2) {
    num1 = calculate(operator, num1, num2);
    num2 = "";
  }

  operator = newOperator;
  state = "secondNumber";
  updateDisplay(display, num1);
}

function handleDigit(digit) {
  if (state === "result") {
    clearDisplay(display);
  }

  switch (state) {
    case "firstNumber":
      num1 += digit;
      updateDisplay(display, num1);
      break;
    case "secondNumber":
      num2 += digit;
      updateDisplay(display, num2);
      break;
  }
}

function handleBackspace() {
  if (state === "result") {
    clearDisplay(display);
  }

  switch (state) {
    case "firstNumber":
      num1 = num1.slice(0, -1);
      updateDisplay(display, num1);
      break;
    case "secondNumber":
      num2 = num2.slice(0, -1);
      updateDisplay(display, num2);
      break;
  }
}

function handleEquals() {
  num1 = calculate(operator, num1, num2);
  num2 = "";
  operator = "";
  state = "result";
  updateDisplay(display, num1);
}

document.addEventListener("keydown", (event) => {
  if (num1 === divideByZero) {
    clearDisplay(display);
  }

  if (event.key === "Escape") {
    event.preventDefault();
    clearDisplay(display);
  }
  if (event.key === "+") {
    event.preventDefault();
    handleOperator("plus");
  }
  if (event.key === "-") {
    event.preventDefault();
    handleOperator("minus");
  }
  if (event.key === "*") {
    event.preventDefault();
    handleOperator("times");
  }
  if (event.key === "/") {
    event.preventDefault();
    handleOperator("divide");
  }
  if (
    (event.key >= "0" && event.key <= "9") ||
    (event.key === "." && !decimalButton.disabled)
  ) {
    event.preventDefault();
    handleDigit(event.key);
  }
  if (event.key === "Backspace") {
    event.preventDefault();
    handleBackspace();
  }
  if (event.key === "=" || event.key === "Enter") {
    event.preventDefault();
    handleEquals();
  }
});

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (num1 === divideByZero) {
      clearDisplay(display);
    }

    if (button.classList.contains("clear")) {
      clearDisplay(display);
    }
    if (button.classList.contains("operator")) {
      handleOperator(button.id);
    }
    if (button.classList.contains("digit")) {
      handleDigit(button.textContent);
    }
    if (button.classList.contains("backspace")) {
      handleBackspace();
    }
    if (button.classList.contains("equals")) {
      handleEquals();
    }
  });
});
