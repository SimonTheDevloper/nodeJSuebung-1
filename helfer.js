function generateRandomNumer() {
    return Math.floor(Math.random() * 100 + 1);
}

function celciusZuFahrenheit(celcius) {
    return (celcius * 9) / 5 + 32;
}
module.exports = {
    generateRandomNumer,
    celciusZuFahrenheit
};