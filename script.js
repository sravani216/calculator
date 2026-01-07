const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

function updateDisplay() {
    try {
        if (expression === "") {
            display.value = "";
            return;
        }

        // Live evaluation (only if valid)
        const result = Function("return " + expression)();
        display.value = result;
    } catch {
        display.value = expression;
    }
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.innerText;

        switch (value) {

            case "C":
                expression = "";
                display.value = "";
                break;

            case "=":
                try {
                    const result = Function("return " + expression)();
                    display.value = result;
                    expression = result.toString();
                } catch {
                    display.value = "Error";
                    expression = "";
                }
                break;

            case "√":
                expression = Math.sqrt(Number(expression)).toString();
                display.value = expression;
                break;

            case "x²":
                expression = Math.pow(Number(expression), 2).toString();
                display.value = expression;
                break;

            case "%":
                expression = (Number(expression) / 100).toString();
                display.value = expression;
                break;

            case "π":
                expression += Math.PI;
                updateDisplay();
                break;

            case "sin":
                expression = Math.sin(Number(expression) * Math.PI / 180).toString();
                display.value = expression;
                break;

            case "cos":
                expression = Math.cos(Number(expression) * Math.PI / 180).toString();
                display.value = expression;
                break;

            case "tan":
                expression = Math.tan(Number(expression) * Math.PI / 180).toString();
                display.value = expression;
                break;

            default:
                expression += value;
                updateDisplay();
        }
    });
});
