const tempImg = document.getElementById("temp-icon");
const dewPointImg = document.getElementById("dew-point-icon");
const heatIndexImg = document.getElementById("heat-index-icon");
const windImg = document.getElementById("wind-icon");
const gustImg = document.getElementById("gust-icon");
const humanImg = document.getElementById("human-icon");
const dataUnitImgs = document.getElementsByClassName("data-unit");
const tempIconUrl = new URL("./assets/thermometer.svg", import.meta.url);
const dewPointIconUrl = new URL("./assets/water.svg", import.meta.url);
const heatIndexIconUrl = new URL("./assets/sun.svg", import.meta.url);
const tempFahIconUrl = new URL("./assets/fahrenheit.svg", import.meta.url);
const windIconUrl = new URL("./assets/wind.svg", import.meta.url);
const cloudWindIconUrl = new URL("./assets/cloud-wind.svg", import.meta.url);
const humanIconUrl = new URL("./assets/human.svg", import.meta.url);
tempImg.src = tempIconUrl;
dewPointImg.src = dewPointIconUrl;
heatIndexImg.src = heatIndexIconUrl;
windImg.src = windIconUrl;
gustImg.src = cloudWindIconUrl;
humanImg.src = humanIconUrl;
for (const img of dataUnitImgs) {
  img.src = tempFahIconUrl;
}
