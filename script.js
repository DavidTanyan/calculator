let currentInput = "";
let operator = "";
let firstNumber = "";
let secondNumber = "";

const display = document.getElementById("display");

function appendNumber(number) {
    currentInput += number;
    display.value = currentInput;
}

function appendOperator(op) {
    if (currentInput === "") return;
    firstNumber = currentInput;
    operator = op;
    currentInput = "";
}

function calculate() {
    if (currentInput === "" || firstNumber === "") return;
    secondNumber = currentInput;

    let num1 = parseFloat(firstNumber);
    let num2 = parseFloat(secondNumber);
    let result;

    if (operator === "+") result = num1 + num2;
    else if (operator === "-") result = num1 - num2;
    else if (operator === "*") result = num1 * num2;
    else if (operator === "/") {
        if (num2 === 0) {
            display.value = "Ошибка";
            currentInput = "";
            return;
        }
        result = num1 / num2;
    }

    display.value = result;
    currentInput = result.toString();
    firstNumber = "";
    operator = "";
}

function clearDisplay() {
    currentInput = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";
    display.value = "";
}