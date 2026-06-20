const Celsius = document.getElementById("Celsius");
const Fahrenheit = document.getElementById("Fahrenheit");
const Kelvin = document.getElementById("Kelvin");


function calculateTemp(event) {
    debugger;
    const currencyValue = Number(event.target.value);

    switch (event.target.name) {
        case "Celsius":
            Kelvin.value = (currencyValue + 273.32).toFixed(2);
            Fahrenheit.value = (currencyValue * 1.8 + 32).toFixed(2);
            break;
        case "Fahrenheit":
            Celsius.value = ((currencyValue - 32) / 1.8).toFixed(2);
            Kelvin.value = ((currencyValue - 32) / 1.8 + 273.32).toFixed(2);
            break;
        case "Kelvin":
            Celsius.value = (currencyValue - 273.32).toFixed(2);
            Fahrenheit.value =( (currencyValue - 273.32) * 1.8 + 32).toFixed(2);
            break;
        default:
            break;
    }
}