# Forecastly
Forecastly is an advanced weather dashboard that provides real-time weather updates and detailed forecasts for locations worldwide. With a sleek, responsive interface inspired by the latest design trends, Forecastly offers interactive maps, dynamic backgrounds reflecting current conditions, and comprehensive information including temperature, humidity, wind speed, air quality, and weekly forecasts. The application supports location detection, quick city searches, customizable measurement units, and a personal favorites feature for frequently visited places. Designed for usability and style, Forecastly helps users plan their day at a glance—anytime, anywhere.

## Weather API setup

Copy `config.example.js` to `config.js` and set `window.WEATHER_API_KEY` to your WeatherAPI key. `config.js` is ignored by Git. Browser applications expose API keys to visitors, so restrict the key to the deployed domain in the WeatherAPI dashboard. Rotate any key that was previously committed.
