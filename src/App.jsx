import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C");

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(`https://wttr.in/${city}?format=j1`);
      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      const current = data.current_condition[0];

      setWeather({
        name: city,
        tempC: current.temp_C,
        tempF: current.temp_F,
        condition: current.weatherDesc[0].value,
      });

    } catch (err) {
      setError("City not found or unable to fetch weather.");
    } finally {
      setLoading(false);
    }
  };

  const toggleUnit = () => {
    setUnit(unit === "C" ? "F" : "C");
  };

 
  const getWeatherIcon = (condition) => {
    const text = condition.toLowerCase();

    if (text.includes("rain")) return "09d";
    if (text.includes("cloud")) return "03d";
    if (text.includes("clear") || text.includes("sun")) return "01d";
    if (text.includes("snow")) return "13d";

    return "01d"; 
  };

  return (
    <div className="container">
      <h1>☁️ Simple Weather Checker</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather} disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      <div className="toggle">
        <button onClick={toggleUnit}>
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && !error && (
        <div className="card">
          <h2>{weather.name}</h2>

          {}
          <img
            src={`https://openweathermap.org/img/wn/${getWeatherIcon(
              weather.condition
            )}@2x.png`}
            alt="weather icon"
            style={{ width: "90px", margin: "10px 0" }}
          />

          <p>
            {unit === "C" ? weather.tempC : weather.tempF}°{unit}
          </p>

          <p>{weather.condition}</p>
        </div>
      )}
    </div>
  );
}

export default App;