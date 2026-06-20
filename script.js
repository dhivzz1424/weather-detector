async function getWeather() {

    const city = document.getElementById("city").value;
    const weatherDiv = document.getElementById("weather");

    const apiKey = "e39bdb2ce40ea651fb4c5e4b764b4dbf";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        console.log(response.status);

        const data = await response.json();
        console.log(data);

        

        weatherDiv.innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
            <p>Weather: ${data.weather[0].description}</p>
        `;

    }
    catch(error){

        weatherDiv.innerHTML =
        `<p style="color:red">${error.message}</p>`;
    }
}