
document.addEventListener("DOMContentLoaded", () => {
    const temperatureInput = document.getElementById("temperature");
    const fromUnit = document.getElementById("fromUnit");
    const toUnit = document.getElementById("toUnit");
    const convertBtn = document.getElementById("convertBtn");
    const swapBtn = document.getElementById("swapBtn");
    const resetBtn = document.getElementById("resetBtn");
    const result = document.getElementById("result");
    const resultUnit = document.getElementById("resultUnit");
    const errorMessage = document.getElementById("errorMessage");

    // Convert input temperature to Celsius first
    function toCelsius(value, unit) {
        if (unit === "fahrenheit") {
            return (value - 32) * 5 / 9;
        }

        if (unit === "kelvin") {
            return value - 273.15;
        }

        return value;
    }

    // Convert Celsius to the selected unit
    function fromCelsius(value, unit) {
        if (unit === "fahrenheit") {
            return (value * 9 / 5) + 32;
        }

        if (unit === "kelvin") {
            return value + 273.15;
        }

        return value;
    }

    function getSymbol(unit) {
        const symbols = {
            celsius: "°C",
            fahrenheit: "°F",
            kelvin: "K"
        };

        return symbols[unit];
    }

    // Convert temperature
    convertBtn.addEventListener("click", () => {
        const value = temperatureInput.value.trim();
        const temperature = Number(value);

        errorMessage.textContent = "";

        if (value === "" || !Number.isFinite(temperature)) {
            errorMessage.textContent = "Please enter a valid temperature.";
            return;
        }

        if (fromUnit.value === "kelvin" && temperature < 0) {
            errorMessage.textContent = "Kelvin temperature cannot be below 0 K.";
            return;
        }

        const celsius = toCelsius(temperature, fromUnit.value);

        if (celsius < -273.15) {
            errorMessage.textContent =
                "Temperature cannot be below absolute zero (-273.15 °C).";
            return;
        }

        const converted = fromCelsius(celsius, toUnit.value);

        result.textContent = `${converted.toFixed(2)} ${getSymbol(toUnit.value)}`;
        resultUnit.textContent =
            `${temperature} ${getSymbol(fromUnit.value)} converted to ${toUnit.value}`;
    });

    // Swap selected units
    swapBtn.addEventListener("click", () => {
        const previousFrom = fromUnit.value;

        fromUnit.value = toUnit.value;
        toUnit.value = previousFrom;

        errorMessage.textContent = "";
        result.textContent = "--";
        resultUnit.textContent = "Your result will appear here";
    });

    // Reset converter
    resetBtn.addEventListener("click", () => {
        temperatureInput.value = "";
        fromUnit.value = "celsius";
        toUnit.value = "fahrenheit";

        result.textContent = "--";
        resultUnit.textContent = "Your result will appear here";
        errorMessage.textContent = "";
    });

    console.log("Tempora Temperature Converter loaded successfully!");
});
