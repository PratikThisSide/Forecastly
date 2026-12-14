const API_ENDPOINT = "https://api.weatherapi.com/v1/forecast.json";

export function buildForecastUrl(query, apiKey) {
    const key = typeof apiKey === "string" ? apiKey.trim() : "";
    if (!key) {
        throw new Error("Weather API key is not configured. Add it to config.js.");
    }
    if (typeof query !== "string" || !query.trim()) {
        throw new Error("A city or coordinate is required.");
    }

    const url = new URL(API_ENDPOINT);
    url.searchParams.set("key", key);
    url.searchParams.set("q", query.trim());
    url.searchParams.set("days", "7");
    url.searchParams.set("aqi", "yes");
    url.searchParams.set("alerts", "no");
    return url.toString();
}

export function parseFavorites(raw) {
    try {
        const favorites = JSON.parse(raw || "[]");
        if (!Array.isArray(favorites)) return [];
        return favorites.filter((favorite) =>
            favorite &&
            typeof favorite.name === "string" &&
            favorite.name.trim().length > 0 &&
            favorite.name.length <= 120 &&
            Number.isFinite(favorite.lat) && favorite.lat >= -90 && favorite.lat <= 90 &&
            Number.isFinite(favorite.lon) && favorite.lon >= -180 && favorite.lon <= 180
        );
    } catch {
        return [];
    }
}

export function weatherIconUrl(iconPath) {
    if (typeof iconPath !== "string") return "";
    try {
        const url = new URL(iconPath.startsWith("//") ? `https:${iconPath}` : iconPath);
        return url.protocol === "https:" && url.hostname === "cdn.weatherapi.com" ? url.href : "";
    } catch {
        return "";
    }
}

export function formatUsEpaIndex(value) {
    if (value === null || value === undefined || value === "") {
        return { value: "Unavailable", label: "Unavailable", description: "Air quality data is not available" };
    }
    const index = Number(value);
    const categories = {
        1: ["Good", "Air quality is satisfactory"],
        2: ["Moderate", "Air quality is acceptable"],
        3: ["Unhealthy for Sensitive Groups", "Sensitive people may experience health effects"],
        4: ["Unhealthy", "Everyone may begin to experience health effects"],
        5: ["Very Unhealthy", "Health alert: everyone may experience more serious effects"],
        6: ["Hazardous", "Health warning: everyone may experience serious health effects"],
    };
    if (!Number.isInteger(index) || !categories[index]) {
        return { value: "Unavailable", label: "Unavailable", description: "Air quality data is not available" };
    }
    const [label, description] = categories[index];
    return { value: index, label, description };
}
