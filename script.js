document.getElementById('get-weather-btn').addEventListener('click', async () => {
    const city = document.getElementById('city-input').value;
    const apiKey = "56d48c7f95310d659259976057ea11b0"; // Replace with your API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('City not found');
        }
        const data = await response.json();
        const weatherIcon = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        const weatherInfo = `
            <div class="city-info">
                <h2>${data.name}, ${data.sys.country}</h2>
                <img src="${weatherIcon}" alt="${data.weather[0].description}" class="weather-icon">
            </div>
            <div class="temperature-info">
                <p>Temperature: <strong>${Math.round(data.main.temp)}°C</strong></p>
                <p>Feels Like: <strong>${Math.round(data.main.feels_like)}°C</strong></p>
            </div>
            <div class="condition-info">
                <p>Condition: <strong>${data.weather[0].description}</strong></p>
                <p>Humidity: <strong>${data.main.humidity}%</strong></p>
                <p>Wind Speed: <strong>${data.wind.speed} m/s</strong></p>
            </div>
        `;
        document.getElementById('weather-result').innerHTML = weatherInfo;
    } catch (error) {
        document.getElementById('weather-result').innerHTML = `<p>${error.message}</p>`;
    }
});
