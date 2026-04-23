import { getWeather } from "./get-weather";

const location = document.getElementById("location");
const country = document.getElementById("country");
const temp = document.getElementById("temp-data");
const condImg = document.getElementById("condition-img");
const maxTemp = document.getElementById("max-temp-data");
const minTemp = document.getElementById("min-temp-data");
const windSpeed = document.getElementById("wind-speed-data");
const gustSpeed = document.getElementById("gust-speed-data");
const feelsLike = document.getElementById("feels-like-data");

async function renderData(city) {
  const data = await getWeather(city);
  location.textContent = data.location.name;
  country.textContent = data.location.country;
  temp.textContent = data.current.temp_f;
}
