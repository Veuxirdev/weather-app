import { getWeather } from "./get-weather";

const location = document.getElementById("location");
const country = document.getElementById("country");
const temp = document.getElementById("temp-data");
const condImg = document.getElementById("condition-img");
const description = document.getElementById("description");
const dewPoint = document.getElementById("dew-point-data");
const heatIndex = document.getElementById("heat-index-data");
const windSpeed = document.getElementById("wind-speed-data");
const gustSpeed = document.getElementById("gust-speed-data");
const feelsLike = document.getElementById("feels-like-data");

async function renderData(city) {
  try {
    const data = await getWeather(city);
    if (!data) {
      console.error("The data is not available");
      return;
    }
    location.textContent = data.location.name;
    country.textContent = data.location.country;
    temp.textContent = data.current.temp_f;
    condImg.src = "https:" + data.current.condition.icon;
    description.textContent = data.current.condition.text;
    dewPoint.textContent = data.current.dewpoint_f;
    heatIndex.textContent = data.current.heatindex_f;
    windSpeed.textContent = data.current.wind_mph + " Mph";
    gustSpeed.textContent = data.current.gust_mph + " Mph";
    feelsLike.textContent = data.current.feelslike_f;
  } catch (error) {
    console.error(error);
  }
}

export { renderData };
