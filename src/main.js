const cityInput = document.querySelector(".city-input");
const searchBtn = document.querySelector(".search-btn");
const notFoundSection = document.querySelector(".not-found");
const searchCitySection = document.querySelector(".search-city");
const weatherInfoSection = document.querySelector(".weather-info");
const countryTxt = document.querySelector(".country-txt");
const tempTxt = document.querySelector(".temp-txt");
const conditionText = document.querySelector(".condition-text");
const humidityValueTxt = document.querySelector(".humidity-value-txt");
const windValueTxt = document.querySelector(".wind-value-txt");
const weatherSummaryImg = document.querySelector(".weather-summary-img");
const currentDateTxt = document.querySelector(".current-date-txt ");
const forecastItemsContainer = document.querySelector(
  ".forecast-items-container"
);
const apiKey = "034c83764e83b35890dde74f02c996b5";
handleInputSubmit = function (e) {
  e.preventDefault();
  if (cityInput.value.trim() != "") {
    updateWeatherInfo(cityInput.value);
    cityInput.value = "";
    cityInput.blur();
  }
};
searchBtn.addEventListener("click", handleInputSubmit);
cityInput.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    handleInputSubmit(e);
  }
});
async function getFetchData(endPoint, city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(apiUrl);
  return response.json();
}
function getWeatherIcon(id) {
  if (id <= 232) return "thunderstrom.svg";
  if (id <= 321) return "drizzle.svg";
  if (id <= 531) return "rain.svg";
  if (id <= 622) return "snow.svg";
  if (id <= 781) return "atmosphere.svg";
  if (id <= 800) return "clear.svg";
  else return "clouds.svg";
}
function getCurrentDate() {
  const currentDate = new Date();
  const opt = {
    weekday: "short",
    day: "2-digit",
    month: "short",
  };
  return currentDate.toLocaleDateString("en-GB", opt);
}
async function updateWeatherInfo(city) {
  const WeatherData = await getFetchData("weather", city);
  if (WeatherData.cod != 200) {
    return showDisplaySection(notFoundSection);
  }
  const {
    name: country,
    main: { temp, humidity },
    weather: [{ id, main }],
    wind: { speed },
  } = WeatherData;
  countryTxt.textContent = country;
  tempTxt.textContent = Math.round(temp) + "℃";
  conditionText.textContent = main;
  humidityValueTxt.textContent = humidity + "%";
  windValueTxt.textContent = speed + "M/s";
  currentDateTxt.textContent = getCurrentDate();
  weatherSummaryImg.src = `../assets/weather/${getWeatherIcon(id)}`;

  await updateForecastInfo(city);

  showDisplaySection(weatherInfoSection);
}
async function updateForecastInfo(city) {
  const foreCastData = await getFetchData("forecast", city);
  const timeTaken = "12:00:00";
  const todayDate = new Date().toISOString().split("T")[0];
  forecastItemsContainer.innerHTML = "";
  foreCastData.list.forEach((forecast) => {
    if (
      forecast.dt_txt.includes(timeTaken) &&
      !forecast.dt_txt.includes(todayDate)
    ) {
      console.log(forecast);
      updateForecastItem(forecast);
    }
  });
}
function updateForecastItem(foreCastData) {
  const {
    dt_txt: date,
    weather: [{ id }],
    main: { temp },
  } = foreCastData;
  const dateTaken = new Date(date);
  const dateopt = {
    day: "2-digit",
    month: "short",
  };
  const dateREsult = dateTaken.toLocaleDateString("en-Us", dateopt);
  const foreCastItem = ` <div class="forecast-item">
            <h5 class="forecast-item-date regular-txt">${dateREsult}</h5>
            <img
              src="../assets/weather/${getWeatherIcon(id)}"
              alt=""
              class="forecast-item-img"
            />
            <h5 class="forecast-item-temp">${Math.round(temp)}℃</h5>
          </div>`;
  forecastItemsContainer.insertAdjacentHTML("beforeend", foreCastItem);
}
function showDisplaySection(section) {
  [weatherInfoSection, searchCitySection, notFoundSection].forEach(
    (section) => (section.style.display = "none")
  );
  section.style.display = "flex";
}
