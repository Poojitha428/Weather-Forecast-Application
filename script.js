const apiKey = "YOUR_OPENWEATHER_API_KEY_HERE";

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const weatherDiv = document.getElementById("weatherInfo");

  if (!city) {
    weatherDiv.innerHTML = "⚠️ Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      weatherDiv.innerHTML = "❌ City not found.";
      return;
    }

    const { main, weather, wind } = data;
    weatherDiv.innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡️ Temperature: ${main.temp}°C</p>
      <p>💧 Humidity: ${main.humidity}%</p>
      <p>🌬️ Wind Speed: ${wind.speed} m/s</p>
      <p>${weather[0].description}</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = "⚠️ Unable to fetch weather data.";
  }
}
