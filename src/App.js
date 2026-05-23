import { useState } from "react";
import "./styles.css";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "d04c14b0833a16e7f06c80315e86d11e";

  const getWeather = async () => {
    if (city.trim() === "") return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("LOCATION NOT FOUND");

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="terminal">
        <h1>WEATHER NODE // ACTIVE</h1>

        <div className="input-line">
          <span>&gt;</span>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="enter_city..."
          />
          <button onClick={getWeather}>RUN</button>
        </div>

        {loading && <p className="status">FETCHING DATA...</p>}
        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="output">
            <p>LOCATION: {weather.name}</p>
            <p>TEMP: {weather.main.temp}°C</p>
            <p>STATE: {weather.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}