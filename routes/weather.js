const express = require("express");
const { AppError } = require("../middleware/errorHandler");

const router = express.Router();

const OPENWEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";

// Turns OpenWeather's response into the shape the frontend expects.
function formatWeather(data) {
  return {
    city: data.name,
    country: data.sys?.country || "--",
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: data.weather?.[0]?.main || "Unknown",
    humidity: data.main.humidity,
    // OpenWeather returns wind speed in m/s when units=metric. Convert to km/h.
    windSpeed: Math.round(data.wind.speed * 3.6),
  };
}

// GET /api/weather/:city
router.get("/:city", async (req, res, next) => {
  const city = (req.params.city || "").trim();

  if (!/^[A-Za-z][A-Za-z\s\-'.]{0,99}$/.test(city)) {
    return next(new AppError("City name must contain only letters, spaces, hyphens or apostrophes.", 400));
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    return next(new AppError("Server is missing OPENWEATHER_API_KEY in its .env file.", 500));
  }

  try {
    const url = new URL(OPENWEATHER_URL);
    url.searchParams.set("q", city);
    url.searchParams.set("appid", apiKey);
    url.searchParams.set("units", "metric");

    const response = await fetch(url);

    if (response.status === 404) {
      return next(new AppError(`City "${city}" was not found. Check the spelling and try again.`, 404));
    }
    if (response.status === 401) {
      return next(new AppError("OpenWeather rejected the API key. Check OPENWEATHER_API_KEY in .env.", 500));
    }
    if (!response.ok) {
      return next(new AppError("Weather service is unavailable right now. Please try again.", 502));
    }

    const data = await response.json();
    res.json(formatWeather(data));
  } catch (err) {
    // Network failure, DNS error, etc.
    next(new AppError("Could not reach the weather service. Check your internet connection.", 502));
  }
});

module.exports = router;
