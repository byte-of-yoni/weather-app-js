# WeatherApp by Yoni

WeatherApp is a simple and elegant weather forecast web application built using HTML, CSS, and JavaScript. It uses the OpenWeatherMap API to fetch current weather data and a 4-day forecast based on the searched city.

## Features

- Search weather by city name
- Shows:
  - City name and current date
  - Temperature and weather condition
  - Humidity and wind speed
- 4-day forecast at 12:00 PM
- Weather condition icons
- Handles city not found errors
- Responsive design with Material Symbols

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- OpenWeatherMap API

## Project Structure

weather-app/
├── index.html
├── src/
│ ├── main.js
│ └── stylesheet.css
├── assets/
│ ├── weather/
│ │ ├── clear.svg
│ │ ├── clouds.svg
│ │ └── ...
│ └── message/
│ ├── search-city.png
│ └── not-found.png

## API Key

This project uses the OpenWeatherMap API. To run it, replace the `apiKey` in `main.js` with your own key.

1. Visit https://openweathermap.org/api
2. Sign up and generate an API key
3. In `main.js`, replace the line:
   const apiKey = "034c83764e83b35890dde74f02c996b5";
   with your own key if needed

## How It Works

- User enters a city name and clicks search
- Weather data and forecast are fetched from the OpenWeatherMap API
- Data is displayed in the app UI
- If the city is not found, a friendly error message is shown

## Author

Yohannes Teferi

## License

This project is licensed under the MIT License.
