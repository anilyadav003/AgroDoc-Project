import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const OPENWEATHER_API_KEY = "248d20e7ce2b4d3840cd5c3b78edb567"; // keep your key here
const GEO_LIMIT = 6; // number of suggestions

export default function Weather() {
  const [mode, setMode] = useState("manual"); // default = manual
  const [city, setCity] = useState(""); // text in input
  const [suggestions, setSuggestions] = useState([]); // autocomplete list
  const [selectedPlace, setSelectedPlace] = useState(null); // chosen suggestion {name, state, country, lat, lon}
  const [coords, setCoords] = useState(null); // {lat, lon}
  const [locationLabel, setLocationLabel] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState(""); // used in UI so no linter error
  const [loading, setLoading] = useState(false);

  const debounceRef = useRef(null);

  useEffect(() => {
    // if user chooses live mode, get location immediately
    if (mode === "live") {
      getLiveLocation();
    } else {
      // manual mode default: clear live coords/weather
      setCoords(null);
      setWeather(null);
      setForecast([]);
      setLocationLabel("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  useEffect(() => {
    // when coords change (either from suggestion or live), fetch weather
    if (coords) {
      fetchWeatherByCoords(coords.lat, coords.lon);
      fetchForecastByCoords(coords.lat, coords.lon);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coords]);

  // -------------------------
  // Live location
  // -------------------------
  const getLiveLocation = () => {
    setError("");
    setLoading(true);

    if (!navigator.geolocation) {
      setError("Geolocation not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lon: longitude });

        // try to fetch reverse geocoding name for label
        try {
          const res = await axios.get(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${OPENWEATHER_API_KEY}`
          );
          if (res.data && res.data.length > 0) {
            const loc = res.data[0];
            setLocationLabel(`${loc.name}${loc.state ? ", " + loc.state : ""}, ${loc.country}`);
          } else {
            setLocationLabel("Current Location");
          }
        } catch {
          setLocationLabel("Current Location");
        }

        setLoading(false);
      },
      (err) => {
        setError("Location access denied. Please enable GPS or choose Manual mode.");
        setLoading(false);
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
    );
  };

  // -------------------------
  // Autocomplete (manual search)
  // -------------------------
  const onCityInput = (q) => {
    setCity(q);
    setError("");
    setSelectedPlace(null);
    setWeather(null);
    setForecast([]);
    setLocationLabel("");

    // clear previous debounce
    if (debounceRef.current) clearTimeout(debounceRef.current);

    // small debounce so API is not called on every keystroke
    debounceRef.current = setTimeout(() => {
      if (!q || q.trim().length < 2) {
        setSuggestions([]);
        return;
      }
      fetchCitySuggestions(q.trim());
    }, 350);
  };

  const fetchCitySuggestions = async (q) => {
    try {
      // adding ,IN forces search within India in OpenWeather
      const query = encodeURIComponent(`${q},IN`);
      const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=${GEO_LIMIT}&appid=${OPENWEATHER_API_KEY}`;
      const res = await axios.get(url);

      // Filter to ensure only India (just in case)
      const indiaOnly = (res.data || []).filter((item) => item.country === "IN");

      // Map to required format: { name, state, country, lat, lon }
      const mapped = indiaOnly.map((it) => ({
        name: it.name,
        state: it.state || "",
        country: it.country,
        lat: it.lat,
        lon: it.lon,
      }));

      setSuggestions(mapped);
    } catch (e) {
      setSuggestions([]);
      // we keep silent to UX, but set a lightweight error if nothing works
      setError("Failed to fetch suggestions. Try again.");
    }
  };

  const chooseSuggestion = (place) => {
    setSelectedPlace(place);
    setCity(`${place.name}${place.state ? ", " + place.state : ""}`);
    setSuggestions([]);
    setCoords({ lat: place.lat, lon: place.lon });
    setLocationLabel(`${place.name}${place.state ? ", " + place.state : ""}, ${place.country}`);
  };

  // -------------------------
  // Fetch weather & forecast by coords
  // -------------------------
  const fetchWeatherByCoords = async (lat, lon) => {
    setError("");
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`
      );
      processWeather(res.data);
    } catch {
      setError("Failed to fetch current weather.");
    }
  };

  const fetchForecastByCoords = async (lat, lon) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`
      );
      // pick next two days (approx every 8 entries ~= 24 hours)
      const nextTwo = (res.data.list || [])
        .filter((_, i) => i % 8 === 0)
        .slice(1, 3)
        .map((f) => ({
          date: f.dt_txt,
          temp: f.main.temp,
          condition: f.weather[0].main,
          icon: f.weather[0].icon,
          pop: Math.round((f.pop || 0) * 100),
        }));
      setForecast(nextTwo);
    } catch {
      // non-fatal
      setForecast([]);
    }
  };

  const processWeather = (data) => {
    const rainChance = data.rain ? "Likely" : "Low";
    setWeather({
      temp: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      wind: data.wind.speed,
      condition: data.weather[0].main,
      icon: data.weather[0].icon,
      rainChance,
    });
  };

  // -------------------------
  // UI helpers
  // -------------------------
  const handleUseLive = () => {
    setMode("live");
    getLiveLocation();
  };

  const handleManualMode = () => {
    setMode("manual");
    setCity("");
    setSuggestions([]);
    setSelectedPlace(null);
    setCoords(null);
    setWeather(null);
    setForecast([]);
    setLocationLabel("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-green-50 p-6 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-green-700 mb-4">🌤 Weather (India only)</h2>

        {/* Mode */}
        <div className="flex gap-3 mb-4 items-center">
          <button
            onClick={handleManualMode}
            className={`px-3 py-1 rounded ${mode === "manual" ? "bg-green-700 text-white" : "bg-gray-100"}`}
          >
            Manual (default)
          </button>
          <button
            onClick={handleUseLive}
            className={`px-3 py-1 rounded ${mode === "live" ? "bg-green-700 text-white" : "bg-gray-100"}`}
          >
            Live Location
          </button>
          <button
            onClick={() => {
              // re-run manual search for current city text
              if (city) fetchCitySuggestions(city);
            }}
            className="ml-auto text-sm text-gray-600 underline"
          >
            Refresh suggestions
          </button>
        </div>

        {/* Manual search input */}
        {mode === "manual" && (
          <div className="relative mb-4">
            <input
              type="text"
              value={city}
              onChange={(e) => onCityInput(e.target.value)}
              placeholder="Type city or village (India only). e.g. 'Nalgonda' or 'Pune'..."
              className="w-full border rounded p-2"
            />

            {/* suggestions dropdown */}
            {suggestions.length > 0 && (
              <div className="absolute left-0 right-0 bg-white border rounded mt-1 z-10 max-h-56 overflow-auto">
                {suggestions.map((s, idx) => (
                  <div
                    key={idx}
                    onClick={() => chooseSuggestion(s)}
                    className="p-2 hover:bg-green-50 cursor-pointer"
                  >
                    <div className="font-medium">{s.name}{s.state ? `, ${s.state}` : ""}</div>
                    <div className="text-xs text-gray-500">District/State: {s.state || "—"}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Live info and location label */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {locationLabel || (mode === "manual" ? "Manual mode — choose a city" : "Waiting for live location...")}
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-3 text-red-600">
            {error}
          </div>
        )}

        {/* Weather summary */}
        {weather && (
          <div className="text-center mb-6">
            <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt="" className="mx-auto" />
            <h3 className="text-4xl font-bold text-green-700">{weather.temp.toFixed(1)}°C</h3>
            <p className="text-gray-600">{weather.condition}</p>

            <div className="grid grid-cols-3 gap-2 mt-3">
              <div className="bg-green-50 p-2 rounded">Humidity: <strong>{weather.humidity}%</strong></div>
              <div className="bg-green-50 p-2 rounded">Wind: <strong>{weather.wind} m/s</strong></div>
              <div className="bg-green-50 p-2 rounded">Feels: <strong>{weather.feels_like}°C</strong></div>
            </div>
          </div>
        )}

        {/* Forecast */}
        {forecast.length > 0 && (
          <div>
            <h4 className="text-lg font-semibold text-green-700 mb-2">Next 2 days</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {forecast.map((f, i) => (
                <div key={i} className="bg-green-50 p-3 rounded">
                  <div className="font-medium">{new Date(f.date).toLocaleDateString()}</div>
                  <img src={`https://openweathermap.org/img/wn/${f.icon}@2x.png`} className="w-16" alt="" />
                  <div className="text-green-700 font-bold">{f.temp}°C</div>
                  <div className="text-sm">Rain: {f.pop}%</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
