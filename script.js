// Gets the calculator display element sa html
const display = document.getElementById("display");

// Adds a value to the display
function appendValue(value) {
    display.value += value;
}

// Clears all display
function clearDisplay() {
    display.value = "";
}

// Delete only last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculates the result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
