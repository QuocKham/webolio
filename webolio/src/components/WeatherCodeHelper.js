export const getWeatherDescription = (code) => {
    switch (code) {
        case 0: return 'Trời quang ☀️';
        case 1: return 'Gần quang 🌤️';
        case 2: return 'Mây rải rác 🌥️';
        case 3: return 'Nhiều mây ☁️';
        case 45: return 'Sương mù 🌫️';
        case 48: return 'Sương mù đọng 🌫️';
        case 51: return 'Mưa phùn nhẹ 💧';
        case 53: return 'Mưa phùn vừa 💧💧';
        case 55: return 'Mưa phùn dày 💧💧💧';
        case 61: return 'Mưa rào nhẹ 🌧️';
        case 63: return 'Mưa rào vừa 🌧️🌧️';
        case 65: return 'Mưa rào nặng hạt 🌧️🌧️🌧️';
        case 80: return 'Mưa rào nhẹ 🌦️';
        case 81: return 'Mưa rào vừa 🌦️🌦️';
        case 82: return 'Mưa rào dữ dội ⛈️';
        case 95: return 'Dông 🌩️';
        case 96: return 'Dông kèm mưa đá nhẹ 🌩️🧊';
        case 99: return 'Dông kèm mưa đá nặng 🌩️🧊🧊';
        default: return 'Không xác định';
    }
};