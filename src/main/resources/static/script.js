window.getWeather = async function () {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city.");
        return;
    }
    try {
        const response = await fetch(`/weather?city=${city}`);
        const data = await response.json();

        if (!data.main) {
            alert("City not found.");
            return;
        }

        document.getElementById("cityName").innerText =
           ` ${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerText =
            Math.round(data.main.temp) + "°C";
            const today = new Date();

            const days = [
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday"
            ];

            const months = [
              "Jan", "Feb", "Mar", "Apr",
              "May", "Jun", "Jul", "Aug",
              "Sep", "Oct", "Nov", "Dec"
            ];

            document.getElementById("day").innerText =
            days[today.getDay()];

            document.getElementById("date").innerText =
           ` ${today.getDate()} ${months[today.getMonth()]}, ${today.getFullYear()}`;

        document.getElementById("description").innerText =
            data.weather[0].description;
           const condition = data.weather[0].main;

           const card = document.querySelector(".weather-card");

//           if (condition === "Clouds") {
//               card.style.backgroundImage = "url('/images/cloud.jpg')";
//           } else {
//               card.style.backgroundImage = "";
//           }

        document.getElementById("humidity").innerText =
            data.main.humidity + "%";

        document.getElementById("wind").innerText =
            data.wind.speed + " m/s";

        document.getElementById("pressure").innerText =
            data.main.pressure + " hPa";

        document.getElementById("visibility").innerText =
            (data.visibility / 1000) + " km";
            const sunrise = new Date(data.sys.sunrise * 1000);
            const sunset = new Date(data.sys.sunset * 1000);

            document.getElementById("sunrise").innerText =
            sunrise.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            });

            document.getElementById("sunset").innerText =
            sunset.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            });

        document.getElementById("icon").src =
           ` https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
           const forecastResponse = await fetch(`/forecast?city=${city}`);
           const forecastData = await forecastResponse.json();

           showForecast(forecastData);

    } catch (error) {
        console.log(error);
        alert("Error fetching weather data.");
    }
}
function showForecast(data) {

    const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    for(let i = 0; i < 5; i++){

        const weather = data.list[i * 8];

       const cityTime = (weather.dt + data.city.timezone) * 1000;
       const date = new Date(cityTime);

        document.getElementById("day"+i).innerText =
            days[date.getDay()];

        document.getElementById("date"+i).innerText =
            date.getDate() + " " + months[date.getMonth()];

        document.getElementById("max"+i).innerText =
            Math.round(weather.main.temp_max) + "°C";

        document.getElementById("min"+i).innerText =
            Math.round(weather.main.temp_min) + "°C";

        document.getElementById("icon"+i).src =
            `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;
    }

}