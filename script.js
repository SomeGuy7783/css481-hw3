const display = document.getElementById("display");
function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        if (display.value === "") return;

        let result = new Function('return ' + display.value)();
        
        display.value = result;
    } catch (error) {
        display.value = "Error";
        setTimeout(() => clearDisplay(), 1000); 
    }
}