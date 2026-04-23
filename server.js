import express from "express";
import { getCoordinates, getCurrentWeather, getWeatherInfo } from "./services/weatherService.js";
import axios from "axios"

const PORT = 8000

const app = express()

app.set("view engine", "ejs")

app.use(express.static("public"))

app.get("/", async (req, res) => {
    const city = req.query.city;

    let weatherData = null;

    try {
        if (city) {
            const location = await getCoordinates(city);
            const weatherResponse = await getCurrentWeather(
                location.latitude,
                location.longitude
            );

            const currentWeather = weatherResponse.current;
            const hourlyWeather = weatherResponse.hourly;
            const dailyWeather = weatherResponse.daily;

            const hourlyForecast = [];

            for (let i = 0; i < 6; i++) {
                const info = getWeatherInfo(hourlyWeather.weather_code[i]);

                hourlyForecast.push({
                    time: hourlyWeather.time[i].slice(11, 16),
                    temperature: Math.round(hourlyWeather.temperature_2m[i]),
                    icon: info.icon
                });
            }

            const weekForecast = [];

            for (let i = 0; i < 7; i++) {
                const info = getWeatherInfo(dailyWeather.weather_code[i]);

                let dayName;

                if (i === 0) {
                    dayName = "Today";
                } else {
                    const date = new Date(dailyWeather.time[i]);
                    dayName = date.toLocaleDateString("en-US", {
                        weekday: "short"
                    });
                }

                weekForecast.push({
                    day: dayName,
                    icon: info.icon,
                    description: info.description,
                    maxTemp: Math.round(dailyWeather.temperature_2m_max[i]),
                    minTemp: Math.round(dailyWeather.temperature_2m_min[i])
                });
            }

            console.log("Location:", location);
            console.log("Current weather:", currentWeather);

            const weatherInfo = getWeatherInfo(currentWeather.weather_code);

            weatherData = {
                city: location.name,
                country: location.country,
                temperature: currentWeather.temperature_2m,
                apparentTemperature: currentWeather.apparent_temperature,
                humidity: currentWeather.relative_humidity_2m,
                windSpeed: currentWeather.wind_speed_10m,
                precipitation: currentWeather.precipitation,
                weatherCode: currentWeather.weather_code,
                description: weatherInfo.description,
                icon: weatherInfo.icon,
                hourlyForecast: hourlyForecast,
                weekForecast: weekForecast,
                humidity: currentWeather.relative_humidity_2m,
                windSpeed: currentWeather.wind_speed_10m,
                chanceOfRain: hourlyWeather.precipitation_probability[0],
                uvIndex: Math.round(hourlyWeather.uv_index[0]),
            };

            try {
        // Connection with our ai
        const aiResponse = await axios.get("http://127.0.0.1:8001/ai-advice", {
            params: {
                temp: weatherData.temperature,
                hum: weatherData.humidity,
                wind: weatherData.windSpeed,
                rain: weatherData.precipitation,
                uv: weatherData.uvIndex,
                cloud: hourlyWeather.cloud_cover ? hourlyWeather.cloud_cover[0] : 0 
            }
        });

        
        weatherData.ai = aiResponse.data; 

    } catch (aiError) {
        console.error("AI Brain is offline:", aiError.message);
        
        weatherData.ai = { outfit: "Unknown", activity: "Check later", umbrella: "Maybe", status: "No Data" };
    }
        }

        res.render("index", { weatherData });
    } catch (error) {
        console.error("Error:", error.message);
        res.render("index", { weatherData: null });
    }
});

app.get("/egg", (req, res) => {
    res.send("This is a eastern EGG!")
})

app.listen(PORT, () => {
    console.log("Server running on port: ", PORT)
})
