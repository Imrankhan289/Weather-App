const apiKey = "7de0bf6a27f841ae98f150439260908";
const search = document.querySelector(".search");
const input = document.querySelector(".search input");
const weatherIcon = document.querySelector(".weather-icon");
const condition = document.querySelector(".condition");
const temperature = document.querySelector(".temp");
const cityElement = document.querySelector(".city");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");

const weatherData = async () => {
  try {
    let cityName = input.value;
    if (cityName.trim() === "") {
      alert("Enter City Name");
      return;
    }
    let url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`;
    let response = await fetch(url);
    let data = await response.json();

    if (data.error) {
      alert("City not found. Please enter a valid city name");
      return;
    }

    if (data.location.name.toLowerCase() !== cityName.trim().toLowerCase()) {
      alert("City not found. Please enter a valid city name.");
      return;
    }
    console.log(data);

    weatherIcon.src = data.current.condition.icon;
    condition.innerText = data.current.condition.text;
    temperature.innerText = Math.round(data.current.temp_c) + "°C";
    cityElement.innerText = data.location.name;
    humidity.innerText = data.current.humidity + "%";
    wind.innerText = data.current.wind_kph + "km/h";
  } catch (err) {
    console.log(err);
  }
};

search.addEventListener("submit", (event) => {
  event.preventDefault();
  weatherData();
});
