import React, { useState, useEffect } from 'react';
import { getWeatherDescription } from './WeatherCodeHelper';

function WeatherDemo() {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // 1. Lấy vị trí của người dùng
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                
                // 2. Gọi API Open-Meteo với vị trí đó
                try {
                    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
                    const data = await response.json();
                    setWeather(data.current_weather);
                } catch (err) {
                    setError('Cannot get weather data.');
                } finally {
                    setLoading(false);
                }
            },
            (err) => {
                setError('Vui lòng cho phép truy cập vị trí.');
                setLoading(false);
            }
        );
    }, []);

    return (
        <div className="project-card">
            {loading ? (
                <p>Getting weather data...</p>
            ) : error ? (
                <p style={{ color: 'var(--primary-color)' }}>{error}</p>
            ) : weather ? (
                <>
                    <div className="project-image" style={{ backgroundImage: "url('/image/clound.gif')" }}>
                        <h2 style={{ fontSize: '3rem', margin: 0 }}>{weather.temperature}°C</h2>
                    </div>
                    <h3>Weather</h3>
                    <p>
                        Nhiệt độ: {weather.temperature}°C
                        <br />
                        {getWeatherDescription(weather.weathercode)}
                        <br />
                        Gió: {weather.windspeed} km/h
                    </p>
                </>
            ) : (
                <p>No data loading.</p>
            )}
        </div>
    );
}

export default WeatherDemo;