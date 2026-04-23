import { renderData } from "./render-weather-data";

const searchBar = document.getElementById("search-input");
const searchButton = document.getElementById("search");

async function handleEnter(e) {}

async function handleButton(e) {}

searchBar.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = searchBar.value;
    renderData(city);
  }
});

searchButton.addEventListener("click", (e) => {
  const city = searchBar.value;
  renderData(city);
});

renderData("mexico");
