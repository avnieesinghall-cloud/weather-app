async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const resultDiv = document.getElementById("weatherResult");

    if (city === "") {
        resultDiv.innerHTML = "<p style='color:yellow;'>Please enter a city name ❗</p>";
        return;
    }

    const apiKey = "bb080563d8fd431928638b5617d3523e";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        resultDiv.innerHTML = "<p>Loading... ⏳</p>";

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {

            // 🌈 Dynamic Background
            const condition = data.weather[0].main;
            if (condition === "Clear") {
                document.body.style.background = "linear-gradient(to right, #fceabb, #f8b500)";
            } else if (condition === "Clouds") {
                document.body.style.background = "linear-gradient(to right, #bdc3c7, #2c3e50)";
            } else if (condition === "Rain") {
                document.body.style.background = "linear-gradient(to right, #4b79a1, #283e51)";
            } else {
                document.body.style.background = "linear-gradient(to right, #4facfe, #00f2fe)";
            }

            resultDiv.innerHTML = `
                <div style="
                    background: white;
                    color: black;
                    padding: 20px;
                    border-radius: 12px;
                    display: inline-block;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
                ">
                    <h2>📍 ${data.name}</h2>
                    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
                    <p><b>🌡 Temperature:</b> ${data.main.temp}°C</p>
                    <p><b>☁ Weather:</b> ${data.weather[0].description}</p>
                    <p><b>💧 Humidity:</b> ${data.main.humidity}%</p>
                    <p><b>🌬 Wind Speed:</b> ${data.wind.speed} m/s</p>
                </div>
            `;
        } else {
            resultDiv.innerHTML = "<p style='color:red;'>City not found ❌</p>";
        }

    } catch (error) {
        resultDiv.innerHTML = "<p style='color:red;'>Error fetching data ❌</p>";
    }
}