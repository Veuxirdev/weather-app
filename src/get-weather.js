const locations = {
  losAngeles: {
    latitude: "34.0523",
    longitude: "-118.2634",
  },
  london: {
    latitude: "51.5139",
    longitude: "-0.1105",
  },
  tokyo: {
    latitude: "35.6928",
    longitude: "139.7476",
  },
  lisbon: {
    latitude: "38.7222",
    longitude: "-9.1394",
  },
  mexicoCity: {
    latitude: "51.5139",
    longitude: "-0.1105",
  },
};

async function getWeather(location) {
  if (!location) {
    alert("Please select a location");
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
