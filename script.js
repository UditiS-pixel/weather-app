
// ==================================
// 1. RAPIDAPI CONFIGURATION
// ==================================

const API_URL =
    "https://weatherapi-com.p.rapidapi.com/forecast.json";

const API_KEY = "5d5da2f05emsh5468d0a62bc28dbp1270fbjsn9e6af400e459";

const API_HOST = "weatherapi-com.p.rapidapi.com";


// ==================================
// 2. SELECT HTML ELEMENTS
// ==================================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherContainer =
    document.getElementById("weatherContainer");

const message = document.getElementById("message");


// ==================================
// 3. SEARCH WEATHER FUNCTION
// ==================================

async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        message.textContent = "Please enter a city name!";
        weatherContainer.classList.add("hidden");
        return;
    }

    message.textContent = "Loading weather data...";
    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    try {

        // API Request

        const response = await fetch(
            `${API_URL}?q=${encodeURIComponent(city)}&days=3`,
            {
                method: "GET",

                headers: {
                    "X-RapidAPI-Key": API_KEY,
                    "X-RapidAPI-Host": API_HOST
                }
            }
        );

        const data = await response.json();

        // Check API Errors

        if (!response.ok) {
            throw new Error(
                data.error?.message || "Unable to fetch weather data"
            );
        }

        // Display Weather

        displayWeather(data);

        message.textContent = "";

    } catch (error) {

        weatherContainer.classList.add("hidden");

        message.textContent =
            error.message || "Something went wrong!";

        console.error("Weather API Error:", error);

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }
}


// ==================================
// 4. DISPLAY CURRENT WEATHER
// ==================================

function displayWeather(data) {

    const location = data.location;
    const current = data.current;

    weatherContainer.classList.remove("hidden");

    document.getElementById("cityName").textContent =
        `${location.name}, ${location.country}`;

    document.getElementById("localTime").textContent =
        `Local Time: ${location.localtime}`;

    document.getElementById("temperature").textContent =
        `${current.temp_c}°C`;

    document.getElementById("condition").textContent =
        current.condition.text;

    document.getElementById("weatherIcon").src =
        "https:" + current.condition.icon;

    document.getElementById("feelsLike").textContent =
        current.feelslike_c;

    document.getElementById("humidity").textContent =
        `${current.humidity}%`;

    document.getElementById("wind").textContent =
        `${current.wind_kph} km/h`;

    document.getElementById("uv").textContent =
        current.uv;

    document.getElementById("visibility").textContent =
        `${current.vis_km} km`;


    // Display Forecast

    displayForecast(data.forecast.forecastday);
}


// ==================================
// 5. DISPLAY 3-DAY FORECAST
// ==================================

function displayForecast(forecastDays) {

    const forecastContainer =
        document.getElementById("forecast");

    forecastContainer.innerHTML = "";

    forecastDays.forEach((day) => {

        const date = new Date(day.date + "T00:00:00");

        const dayName = date.toLocaleDateString(
            "en-US",
            { weekday: "long" }
        );

        const forecastCard = document.createElement("div");

        forecastCard.className = "forecast-card";

        const heading = document.createElement("h3");
        heading.textContent = dayName;

        const icon = document.createElement("img");
        icon.src = "https:" + day.day.condition.icon;
        icon.alt = day.day.condition.text;

        const condition = document.createElement("p");
        condition.textContent = day.day.condition.text;

        const temperature = document.createElement("p");
        temperature.textContent =
            `🌡️ ${day.day.maxtemp_c}°C / ${day.day.mintemp_c}°C`;

        const rain = document.createElement("p");
        rain.textContent =
            `🌧️ Rain: ${day.day.daily_chance_of_rain}%`;

        forecastCard.append(
            heading,
            icon,
            condition,
            temperature,
            rain
        );

        forecastContainer.appendChild(forecastCard);

    });
}


// ==================================
// 6. BUTTON CLICK EVENT
// ==================================

searchBtn.addEventListener("click", getWeather);


// ==================================
// 7. ENTER KEY EVENT
// ==================================

cityInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});