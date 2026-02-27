const apiKey = "e8ecad1da106719f3f053ced65374326";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        alert("City not found");
        return;
      }

      document.getElementById("cityName").innerText = data.name;
      document.getElementById("temperature").innerText =
        "🌡 Temperature: " + data.main.temp + "°C";
      document.getElementById("description").innerText =
        "🌥 Condition: " + data.weather[0].description;
      document.getElementById("humidity").innerText =
        "💧 Humidity: " + data.main.humidity + "%";
      document.getElementById("wind").innerText =
        "🌬 Wind Speed: " + data.wind.speed + " m/s";
    })
    .catch(error => {
      console.log("Error:", error);
      alert("Something went wrong");
    });
});