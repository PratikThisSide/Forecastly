import test from "node:test";
import assert from "node:assert/strict";
import { buildForecastUrl, formatUsEpaIndex, parseFavorites, weatherIconUrl } from "./weather-utils.mjs";

test("builds a forecast request with encoded city and query parameters", () => {
    const url = new URL(buildForecastUrl("New Delhi, India", " test-key "));
    assert.equal(url.origin, "https://api.weatherapi.com");
    assert.equal(url.searchParams.get("q"), "New Delhi, India");
    assert.equal(url.searchParams.get("key"), "test-key");
    assert.equal(url.searchParams.get("days"), "7");
});

test("requires a configured key and a non-empty location", () => {
    assert.throws(() => buildForecastUrl("Pune", " "), /not configured/);
    assert.throws(() => buildForecastUrl(" ", "test-key"), /required/);
});

test("filters malformed, unsafe, and out-of-range saved favorites", () => {
    const raw = JSON.stringify([
        { name: "Pune", lat: 18.52, lon: 73.85 },
        { name: "<img src=x>", lat: 0, lon: 0 },
        { name: "Nowhere", lat: 95, lon: 0 },
        null,
    ]);
    assert.deepEqual(parseFavorites(raw), [
        { name: "Pune", lat: 18.52, lon: 73.85 },
        { name: "<img src=x>", lat: 0, lon: 0 },
    ]);
    assert.deepEqual(parseFavorites("not-json"), []);
});

test("accepts only HTTPS weather provider icons", () => {
    assert.equal(weatherIconUrl("//cdn.weatherapi.com/weather/64x64/day/113.png"),
        "https://cdn.weatherapi.com/weather/64x64/day/113.png");
    assert.equal(weatherIconUrl("javascript:alert(1)"), "");
    assert.equal(weatherIconUrl("https://attacker.example/icon.png"), "");
});

test("maps WeatherAPI US EPA index values to their categories", () => {
    assert.deepEqual(formatUsEpaIndex(1), {
        value: 1, label: "Good", description: "Air quality is satisfactory",
    });
    assert.equal(formatUsEpaIndex(2).label, "Moderate");
    assert.equal(formatUsEpaIndex(3).label, "Unhealthy for Sensitive Groups");
    assert.equal(formatUsEpaIndex(4).label, "Unhealthy");
    assert.equal(formatUsEpaIndex(5).label, "Very Unhealthy");
    assert.equal(formatUsEpaIndex(6).label, "Hazardous");
});

test("does not invent an air quality index for missing or invalid data", () => {
    assert.equal(formatUsEpaIndex(undefined).value, "Unavailable");
    assert.equal(formatUsEpaIndex(50).label, "Unavailable");
});
