async function getWeather(search) {
  if (!search) {
    alert("Please input a location");
  }
  const url = `https://weather.googleapis.com/v1/currentConditions:lookup?key=AIzaSyCRCbP8718GfS8eegqQgwi-CuQMiXI9AnY&location.latitude=${location.latitude}&location.longitude=${location.longitude}&unitsSystem=IMPERIAL`;
  try {
    const response = await fetch(url);
    const locationWeather = await response.json();
    return locationWeather;
  } catch (error) {
    console.error(error);
  }
}

export { getWeather };
