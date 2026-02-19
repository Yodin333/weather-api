const openweathermap = {
    BASE_URL: "https://api.openweathermap.org/data/2.5/weather?q=",
    SECRET_KEY: "41e28ff61dbb5f0941aead7f3cba7b76"
};

const weatherData = async (address) => {
    const url = `${openweathermap.BASE_URL}${encodeURIComponent(address)}&APPID=${openweathermap.SECRET_KEY}`;
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Weather data fetch failed: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching weather data:", error.message);
        throw error;
    }
};

module.exports = weatherData;
