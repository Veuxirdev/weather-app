const tempImg = document.getElementById("temp-icon");
const maxTempImg = document.getElementById("max-temp-icon");
const minTempImg = document.getElementById("min-temp-icon");
const windImg = document.getElementById("wind-icon");
const gustImg = document.getElementById("gust-icon");
const humanImg = document.getElementById("human-icon");
const dataUnitImgs = document.getElementsByClassName("data-unit");
const tempIconUrl = new URL("./assets/thermometer.svg", import.meta.url);
const maxTempIconUrl = new URL(
  "./assets/thermometer-chevron-up.svg",
  import.meta.url,
);
const minTempIconUrl = new URL(
  "./assets/thermometer-chevron-down.svg",
  import.meta.url,
);
const tempFahIconUrl = new URL("./assets/fahrenheit.svg", import.meta.url);
const windIconUrl = new URL("./assets/wind.svg", import.meta.url);
const cloudWindIconUrl = new URL("./assets/cloud-wind.svg", import.meta.url);
const humanIconUrl = new URL("./assets/human.svg", import.meta.url);
tempImg.src = tempIconUrl;
maxTempImg.src = maxTempIconUrl;
minTempImg.src = minTempIconUrl;
windImg.src = windIconUrl;
gustImg.src = cloudWindIconUrl;
humanImg.src = humanIconUrl;
for (const img of dataUnitImgs) {
  img.src = tempFahIconUrl;
}
