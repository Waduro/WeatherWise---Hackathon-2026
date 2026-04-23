export async function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch coordinates");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
    }

    const place = data.results[0];

    return {
        name: place.name,
        latitude: place.latitude,
        longitude: place.longitude,
        country: place.country
    };
}

export async function getCurrentWeather(latitude, longitude) {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
        `&hourly=temperature_2m,weather_code,precipitation_probability,uv_index` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max` +
        `&forecast_hours=6` +
        `&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();

    return {
        current: data.current,
        hourly: data.hourly,
        daily: data.daily
    };
}

export function getWeatherInfo(weatherCode) {
    switch (weatherCode) {
        case 0:
            return {
                description: "Clear sky",
                icon: "☀️"
            };

        case 1:
        case 2:
            return {
                description: "Partly cloudy",
                icon: "⛅"
            };

        case 3:
            return {
                description: "Cloudy",
                icon: "☁️"
            };

        case 45:
        case 48:
            return {
                description: "Foggy",
                icon: "🌫️"
            };

        case 51:
        case 53:
        case 55:
        case 61:
        case 63:
        case 65:
        case 80:
        case 81:
        case 82:
            return {
                description: "Rainy",
                icon: "🌧️"
            };

        case 71:
        case 73:
        case 75:
        case 85:
        case 86:
            return {
                description: "Snowy",
                icon: "❄️"
            };

        case 95:
        case 96:
        case 99:
            return {
                description: "Thunderstorm",
                icon: "⛈️"
            };

        default:
            return {
                description: "Weather unavailable",
                icon: "❔"
            };
    }
}