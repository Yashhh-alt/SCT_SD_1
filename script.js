const tempInput = document.getElementById("tempInput");
const unitSelect = document.getElementById("unit");

const result1 = document.getElementById("result1");
const result2 = document.getElementById("result2");
const icon = document.getElementById("icon");

tempInput.addEventListener("input", convertTemperature);
unitSelect.addEventListener("change", convertTemperature);

function convertTemperature() {

    const temp = parseFloat(tempInput.value);

    if (isNaN(temp)) {
        result1.textContent = "--";
        result2.textContent = "--";
        icon.textContent = "🌡️";
        return;
    }

    let firstResult;
    let secondResult;

    if (unitSelect.value === "celsius") {

        const fahrenheit = (temp * 9 / 5) + 32;
        const kelvin = temp + 273.15;

        firstResult = `${fahrenheit.toFixed(2)} °F`;
        secondResult = `${kelvin.toFixed(2)} K`;

    }

    else if (unitSelect.value === "fahrenheit") {

        const celsius = (temp - 32) * 5 / 9;
        const kelvin = celsius + 273.15;

        firstResult = `${celsius.toFixed(2)} °C`;
        secondResult = `${kelvin.toFixed(2)} K`;

    }

    else {

        const celsius = temp - 273.15;
        const fahrenheit = (celsius * 9 / 5) + 32;

        firstResult = `${celsius.toFixed(2)} °C`;
        secondResult = `${fahrenheit.toFixed(2)} °F`;

    }

    result1.textContent = firstResult;
    result2.textContent = secondResult;

    if (temp < 10) {
        icon.textContent = "❄️";
    }
    else if (temp < 30) {
        icon.textContent = "🌤️";
    }
    else {
        icon.textContent = "🔥";
    }
}