// src/components/ExchangeRateWidget.js
import React, { useState, useEffect, useCallback } from 'react';

// API URL
const API_URL = 'https://api.exchangerate.host/latest?base=USD&symbols=VND';

// CSS cho nút "Làm mới" 
const buttonStyle = {
    fontFamily: 'var(--pixel-font)',
    fontSize: '10px',
    padding: '10px 15px',
    cursor: 'pointer',
    backgroundColor: 'var(--primary-color)',
    color: 'white',
    border: '2px solid #000',
    boxShadow: '2px 2px 0 #000',
    transition: 'transform 0.1s ease, box-shadow 0.1s ease',
    marginTop: '10px',
    display: 'inline-block',
};

const buttonDisabledStyle = {
    ...buttonStyle,
    backgroundColor: '#888',
    cursor: 'default',
    boxShadow: 'none',
    transform: 'translate(2px, 2px)',
};


function ExchangeRateWidget() {
    const [rate, setRate] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchRate = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Network error!');
            
            const data = await response.json();
            if (data && data.rates && data.rates.VND) {
                const formattedRate = data.rates.VND.toLocaleString('vi-VN', {
                    maximumFractionDigits: 0,
                });
                setRate(formattedRate);
            } else {
                throw new Error('API data Error...');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []); 

    useEffect(() => {
        fetchRate();
    }, [fetchRate]);

    const handleRefresh = () => {
        if (!loading) { // Chỉ cho phép refresh khi không đang loading
            fetchRate();
        }
    };

    let content;
    if (loading) {
        content = <h2>Loading...</h2>;
    } else if (error) {
        content = <h2 style={{color: 'var(--primary-color)'}}>{error}</h2>;
    } else if (rate) {
        content = <h2 style={{ fontSize: '2rem', margin: 0 }}>{rate} VND</h2>;
    }

    return (
        <div className="project-card">
            <div className="project-image" style={{ backgroundColor: '#004d40', padding: '20px', color: 'white' }}>
                {content}
            </div>
            <h3>Widget USD</h3>
            <p>1 USD = {rate ? rate : '...'} VND</p>
            <button 
                style={loading ? buttonDisabledStyle : buttonStyle} 
                onClick={handleRefresh} 
                disabled={loading}
            >
                {loading ? '...' : 'Refresh'}
            </button>
        </div>
    );
}

export default ExchangeRateWidget;