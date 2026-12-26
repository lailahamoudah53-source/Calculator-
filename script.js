
// =====================================
// INTERACTIVE JAVASCRIPT CALCULATOR
// =====================================

// Get HTML Elements

const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

const buttons = document.querySelectorAll("button");


// Calculator Variables

let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldResetScreen = false;


// Update Display

function updateDisplay() {

    currentDisplay.textContent = currentValue;

    if (operator !== null && previousValue !== "") {
        previousDisplay.textContent =
            previousValue + " " + getOperatorSymbol(operator);
    } else {
        previousDisplay.textContent = "";
    }
}


// Display Operator Symbol

function getOperatorSymbol(op) {

    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷",
        "%": "%"
    };

    return symbols[op];
}


// Add Number

function appendNumber(number) {

    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (shouldResetScreen) {
        currentValue = number;
        shouldResetScreen = false;
    }

    else if (currentValue === "0") {
        currentValue = number;
    }

    else {
        currentValue += number;
    }

    updateDisplay();
}


// Add Decimal Point

function addDecimal() {

    if (shouldResetScreen || currentValue === "Error") {
        currentValue = "0";
        shouldResetScreen = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}


// Select Operator

function chooseOperator(selectedOperator) {

    if (currentValue === "Error") {
        clearCalculator();
        return;
    }

    if (operator !== null && !shouldResetScreen) {
        calculate();
    }

    previousValue = currentValue;
    operator = selectedOperator;

    shouldResetScreen = true;

    updateDisplay();
}


// Calculate Result

function calculate() {

    if (operator === null || shouldResetScreen) {
        return;
    }

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);

    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operator = null;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;

        default:
            return;
    }

    // Avoid floating point errors
    result = parseFloat(result.toPrecision(12));

    currentValue = String(result);

    previousValue = "";
    operator = null;

    shouldResetScreen = true;

    updateDisplay();
}


// Clear Calculator

function clearCalculator() {

    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldResetScreen = false;

    updateDisplay();
}


// Delete Last Number

function deleteNumber() {

    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = "0";
        shouldResetScreen = false;
    }

    else if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    }

    else {
        currentValue = "0";
    }

    updateDisplay();
}


// Handle Button Clicks

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const number = button.dataset.number;
        const selectedOperator = button.dataset.operator;
        const action = button.dataset.action;

        if (number !== undefined) {
            appendNumber(number);
        }

        else if (selectedOperator !== undefined) {
            chooseOperator(selectedOperator);
        }

        else if (action === "clear") {
            clearCalculator();
        }

        else if (action === "delete") {
            deleteNumber();
        }

        else if (action === "decimal") {
            addDecimal();
        }

        else if (action === "calculate") {
            calculate();
        }

    });

});


// Keyboard Support

document.addEventListener("keydown", event => {

    const key = event.key;

    // Numbers
    if (key >= "0" && key <= "9") {
        appendNumber(key);
    }

    // Decimal Point
    else if (key === ".") {
        addDecimal();
    }

    // Operators
    else if (["+", "-", "*", "/", "%"].includes(key)) {
        chooseOperator(key);
    }

    // Calculate
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    // Clear
    else if (key === "Escape") {
        clearCalculator();
    }

    // Delete Last Number
    else if (key === "Backspace") {
        deleteNumber();
    }

});


// Initial Display

updateDisplay();
