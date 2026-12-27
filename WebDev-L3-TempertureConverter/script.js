const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");

const convertBtn = document.getElementById("convertBtn");

const mainResult = document.getElementById("mainResult");
const fromSymbol = document.getElementById("fromSymbol");
const toSymbol = document.getElementById("toSymbol");

const error = document.getElementById("error");

const symbols = {
    Celsius: "°C",
    Fahrenheit: "°F",
    Kelvin: "K"
};

// Format numbers
function formatNumber(value) {
    return Number(value.toFixed(2)).toString();
}

// Convert all values into Celsius
function toCelsius(value, unit) {
    if (unit === "Celsius") {
        return value;
    }

    if (unit === "Fahrenheit") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "Kelvin") {
        return value - 273.15;
    }
}

// Update unit symbols
function updateSymbols() {
    fromSymbol.textContent = symbols[fromUnit.value];
    toSymbol.textContent = symbols[toUnit.value];
}

// Main conversion function
function convertTemperature() {

    const value = temperatureInput.value.trim();
    const selectedFrom = fromUnit.value;
    const selectedTo = toUnit.value;

    error.textContent = "";

    if (value === "") {
        error.textContent = "Please enter a temperature!";
        return;
    }

    const temperature = Number(value);

    if (!Number.isFinite(temperature)) {
        error.textContent = "Please enter a valid number!";
        return;
    }

    // Convert input to Celsius
    const celsius = toCelsius(temperature, selectedFrom);

    // Absolute Zero validation
    if (celsius < -273.15) {
        error.textContent =
            "Temperature cannot be below Absolute Zero!";
        return;
    }

    // Calculate all temperature values
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Select main output
    let convertedValue;

    if (selectedTo === "Celsius") {
        convertedValue = celsius;
    }
    else if (selectedTo === "Fahrenheit") {
        convertedValue = fahrenheit;
    }
    else {
        convertedValue = kelvin;
    }

    // Display main result
    mainResult.textContent = formatNumber(convertedValue);

    // Display all results
    document.getElementById("celsiusResult").textContent =
        formatNumber(celsius) + " °C";

    document.getElementById("fahrenheitResult").textContent =
        formatNumber(fahrenheit) + " °F";

    document.getElementById("kelvinResult").textContent =
        formatNumber(kelvin) + " K";
}

// Button click
convertBtn.addEventListener("click", convertTemperature);

// Update symbols when dropdown changes
fromUnit.addEventListener("change", () => {
    updateSymbols();
    convertTemperature();
});

toUnit.addEventListener("change", () => {
    updateSymbols();
    convertTemperature();
});

// Enter key support
temperatureInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        convertTemperature();
    }
});

// Initial display
updateSymbols();
convertTemperature();
