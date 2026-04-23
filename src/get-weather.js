async function getWeather(search) {
  if (!search) {
    alert("Please input a location");
    console.error("Location not specified");
    return;
  }
  const url = `https://api.weatherapi.com/v1/current.json?key=f9123b2cf4124248b14193203262104&q=${search}&aqi=no`;
  try {
    const response = await fetch(url);
    const locationWeather = await response.json();
    return locationWeather;
  } catch (error) {
    console.error(error);
  }
}

export { getWeather };
