import { useState } from "react";
import axios from "axios";
import "./App.css";
function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: city,
            appid: "2df651ae4b6996a5ca17ba8c7b5dd9a7", 
            units: "metric",
          },
        }
      );

      setWeather({
        city: res.data.name,
        temp: res.data.main.temp,
        humidity: res.data.main.humidity,
        pressure: res.data.main.pressure,
        condition: res.data.weather[0].description,
        wind: res.data.wind.speed,
      });
    } catch (err) {
      setError("City not found or API error");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="app-container">
    <div className="weather-card">
      <h2 className="weather-title">🌤 Weather Dashboard</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city (e.g. Delhi)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <table className="weather-table">
          <thead>
            <tr>
              <th>City</th>
              <th>Temperature (°C)</th>
              <th>Humidity (%)</th>
              <th>Pressure</th>
              <th>Condition</th>
              <th>Wind Speed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{weather.city}</td>
              <td>{weather.temp}</td>
              <td>{weather.humidity}</td>
              <td>{weather.pressure}</td>
              <td>{weather.condition}</td>
              <td>{weather.wind}</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  </div>
);
}

export default App;