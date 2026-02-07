async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const output = document.getElementById("output");

    if (city === "") {
        output.innerHTML = "Please enter a city name";
        return;
    }

    try {
        // 1. Get latitude & longitude
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );
        const geoData = await geoRes.json();

        if (!geoData.results) {
            output.innerHTML = "City not found";
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        // 2. Get weather using lat & lon
        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        const weatherData = await weatherRes.json();

        const weather = weatherData.current_weather;

        output.innerHTML = `
            <h3>${name}, ${country}</h3>
            <p>Temperature: ${weather.temperature} °C</p>
            <p>Wind Speed: ${weather.windspeed} km/h</p>
        `;
    } catch (error) {
        output.innerHTML = "Something went wrong";
    }
}