async function getWeather() {

  let apiKey = "ee59a37afbfb8a9a488a20512c2aa268";
  let city = document.getElementById("cityInput").value;

  if (city === "") {
    document.getElementById("loading").innerText = "Write a city";
    return;
  }

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  document.getElementById("spinner").style.display = "block";
  document.getElementById("loading").innerText = "Loading...";

  try {
    let res = await fetch(url);
    let data = await res.json();

    if (data.cod !== 200) {
      document.getElementById("spinner").style.display = "none";
      document.getElementById("loading").innerText = "City not found";
      return;
    }

    document.getElementById("spinner").style.display = "none";
    document.getElementById("loading").innerText = "";

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
    document.getElementById("desc").innerText = data.weather[0].description;

    document.getElementById("extra").innerText =
      "Humidity: " + data.main.humidity + "% | Wind: " + data.wind.speed + " m/s";

    let icon = data.weather[0].icon;
    document.getElementById("icon").src =
      `https://openweathermap.org/img/wn/${icon}@2x.png`;

  } catch (error) {
    document.getElementById("spinner").style.display = "none";
    document.getElementById("loading").innerText = "Error loading data";
  }
}