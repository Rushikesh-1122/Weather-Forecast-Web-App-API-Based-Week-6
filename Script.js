const apiKey = "YOUR_API_KEY";

function getWeather() {
  let city = document.getElementById("city").value;

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
  .then(res => res.json())
  .then(data => {
    if(data.cod=="404"){
      alert("City not found");
      return;
    }
    document.getElementById("temp").innerText = "Temp: " + data.main.temp + "°C";
    document.getElementById("desc").innerText = "Weather: " + data.weather[0].description;
    document.getElementById("hum").innerText = "Humidity: " + data.main.humidity + "%";
    document.getElementById("wind").innerText = "Wind: " + data.wind.speed + " km/h";
  });
}
