
/* ==================================
   SMART CALCULATOR - JAVASCRIPT
================================== */

// Get HTML elements
const number1 = document.getElementById("num1");
const number2 = document.getElementById("num2");
const result = document.getElementById("result");

// Get operation buttons
const addButton = document.getElementById("add");
const subtractButton = document.getElementById("subtract");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");
const resetButton = document.getElementById("reset");

// Read and validate input values
function getNumbers() {

    if (number1.value.trim() === "" ||
        number2.value.trim() === "") {

        result.textContent = "Please enter both numbers!";
        return null;
    }

    const a = Number(number1.value);
    const b = Number(number2.value);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        result.textContent = "Please enter valid numbers!";
        return null;
    }

    return { a, b };
}

// Display result
function displayResult(value) {

    result.textContent = Number.isFinite(value)
        ? Number(value.toPrecision(12)).toString()
        : "Result is too large!";
}

// Addition Function
function addition() {

    const numbers = getNumbers();

    if (!numbers) return;

    displayResult(numbers.a + numbers.b);
}

// Subtraction Function
function subtraction() {

    const numbers = getNumbers();

    if (!numbers) return;

    displayResult(numbers.a - numbers.b);
}

// Multiplication Function
function multiplication() {

    const numbers = getNumbers();

    if (!numbers) return;

    displayResult(numbers.a * numbers.b);
}

// Division Function
function division() {

    const numbers = getNumbers();

    if (!numbers) return;

    if (numbers.b === 0) {
        result.textContent = "Cannot divide by zero!";
        return;
    }

    displayResult(numbers.a / numbers.b);
}

// Clear Calculator Function
function clearCalculator() {

    number1.value = "";
    number2.value = "";

    result.textContent = "Your result will appear here";
}

// Event Listeners
addButton.addEventListener("click", addition);

subtractButton.addEventListener("click", subtraction);

multiplyButton.addEventListener("click", multiplication);

divideButton.addEventListener("click", division);

resetButton.addEventListener("click", clearCalculator);
