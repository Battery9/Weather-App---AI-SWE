const API_GEO = "https://geocoding-api.open-meteo.com/v1/search";
const API_WEATHER = "https://api.open-meteo.com/v1/forecast";

const elements = {
  cityInput: document.getElementById("cityInput"),
  searchBtn: document.getElementById("searchBtn"),
  locationBtn: document.getElementById("locationBtn"),
  loading: document.getElementById("loading"),
  error: document.getElementById("error"),
  weatherCard: document.getElementById("weatherCard"),
  forecast: document.getElementById("forecast"),
  cityName: document.getElementById("cityName"),
  currentDate: document.getElementById("currentDate"),
  temperature: document.getElementById("temperature"),
  weatherIcon: document.getElementById("weatherIcon"),
  weatherDescription: document.getElementById("weatherDescription"),
  humidity: document.getElementById("humidity"),
  windSpeed: document.getElementById("windSpeed"),
  visibility: document.getElementById("visibility"),
  pressure: document.getElementById("pressure"),
  forecastContainer: document.getElementById("forecastContainer"),
};

const weatherCodes = {
  0: { icon: "☀️", desc: "Clear sky" },
  1: { icon: "🌤️", desc: "Mainly clear" },
  2: { icon: "⛅", desc: "Partly cloudy" },
  3: { icon: "☁️", desc: "Overcast" },
  45: { icon: "🌫️", desc: "Fog" },
  48: { icon: "🌫️", desc: "Depositing rime fog" },
  51: { icon: "🌦️", desc: "Light drizzle" },
  53: { icon: "🌦️", desc: "Moderate drizzle" },
  55: { icon: "🌧️", desc: "Dense drizzle" },
  61: { icon: "🌧️", desc: "Slight rain" },
  63: { icon: "🌧️", desc: "Moderate rain" },
  65: { icon: "🌧️", desc: "Heavy rain" },
  71: { icon: "🌨️", desc: "Slight snow" },
  73: { icon: "🌨️", desc: "Moderate snow" },
  75: { icon: "❄️", desc: "Heavy snow" },
  77: { icon: "❄️", desc: "Snow grains" },
  80: { icon: "🌦️", desc: "Slight rain showers" },
  81: { icon: "🌧️", desc: "Moderate rain showers" },
  82: { icon: "🌧️", desc: "Violent rain showers" },
  85: { icon: "🌨️", desc: "Snow showers" },
  86: { icon: "❄️", desc: "Heavy snow showers" },
  95: { icon: "⛈️", desc: "Thunderstorm" },
  96: { icon: "⛈️", desc: "Thunderstorm with hail" },
  99: { icon: "⛈️", desc: "Thunderstorm with heavy hail" },
};

function showLoading() {
  elements.loading.classList.remove("hidden");
  elements.error.classList.add("hidden");
  elements.weatherCard.classList.add("hidden");
  elements.forecast.classList.add("hidden");
}

function showError(message) {
  elements.loading.classList.add("hidden");
  elements.error.textContent = message;
  elements.error.classList.remove("hidden");
  elements.weatherCard.classList.add("hidden");
  elements.forecast.classList.add("hidden");
}

function getWeatherInfo(code) {
  return weatherCodes[code] || { icon: "❓", desc: "Unknown" };
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

async function getCoordinates(city) {
  const response = await fetch(
    `${API_GEO}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
  );
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("City not found. Please check the spelling and try again.");
  }

  return data.results[0];
}

async function getWeather(lat, lon) {
  const url = `${API_WEATHER}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,surface_pressure,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
  const response = await fetch(url);
  return await response.json();
}

function updateCurrentWeather(data, cityInfo) {
  const current = data.current;
  const weatherInfo = getWeatherInfo(current.weather_code);

  elements.cityName.textContent = cityInfo.name;
  elements.currentDate.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  elements.temperature.textContent = Math.round(current.temperature_2m);
  elements.weatherIcon.textContent = weatherInfo.icon;
  elements.weatherDescription.textContent = weatherInfo.desc;
  elements.humidity.textContent = `${current.relative_humidity_2m}%`;
  elements.windSpeed.textContent = `${current.wind_speed_10m} km/h`;
  elements.pressure.textContent = `${Math.round(current.surface_pressure)} hPa`;
  elements.visibility.textContent = current.visibility
    ? `${(current.visibility / 1000).toFixed(1)} km`
    : "N/A";

  elements.weatherCard.classList.remove("hidden");
}

function updateForecast(data) {
  const daily = data.daily;
  elements.forecastContainer.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    if (!daily.time[i]) break;

    const weatherInfo = getWeatherInfo(daily.weather_code[i]);
    const dayDiv = document.createElement("div");
    dayDiv.className = "forecast-item";
    dayDiv.innerHTML = `
            <div class="forecast-day">${formatDate(daily.time[i])}</div>
            <div class="forecast-icon">${weatherInfo.icon}</div>
            <div class="forecast-temp">${Math.round(daily.temperature_2m_max[i])}° / ${Math.round(daily.temperature_2m_min[i])}°</div>
        `;
    elements.forecastContainer.appendChild(dayDiv);
  }

  elements.forecast.classList.remove("hidden");
}

async function searchWeather(city) {
  try {
    showLoading();
    const cityInfo = await getCoordinates(city);
    const weatherData = await getWeather(cityInfo.latitude, cityInfo.longitude);
    updateCurrentWeather(weatherData, cityInfo);
    updateForecast(weatherData);
    elements.loading.classList.add("hidden");
  } catch (err) {
    showError(err.message || "Failed to fetch weather data. Please try again.");
  }
}

async function getLocationWeather() {
  if (!navigator.geolocation) {
    showError("Geolocation is not supported by your browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        showLoading();
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const response = await fetch(
          `${API_GEO}?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`,
        );
        const geoData = await response.json();
        const cityInfo = geoData.results?.[0] || {
          name: "Your Location",
          latitude: lat,
          longitude: lon,
        };

        const weatherData = await getWeather(lat, lon);
        updateCurrentWeather(weatherData, cityInfo);
        updateForecast(weatherData);
        elements.loading.classList.add("hidden");
      } catch (err) {
        showError("Failed to get weather for your location.");
      }
    },
    () => {
      showError(
        "Unable to retrieve your location. Please check your browser permissions.",
      );
    },
  );
}

elements.searchBtn.addEventListener("click", () => {
  const city = elements.cityInput.value.trim();
  if (city) searchWeather(city);
});

elements.cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = elements.cityInput.value.trim();
    if (city) searchWeather(city);
  }
});

elements.locationBtn.addEventListener("click", getLocationWeather);

searchWeather("Kolkata");
