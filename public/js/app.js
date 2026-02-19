const weatherForm = document.querySelector('.weatherLocation');
const search = document.querySelector('.input-field');
const weatherIcon = document.querySelector('.weatherIcon i');
const weatherCondition = document.querySelector('.weatherConditon');
const tempElement = document.querySelector('.temperature span');
const locationElement = document.querySelector('.place');
const dateElement = document.querySelector('.date');

// 1. Set the date on page load
const currentDate = new Date();
const options = { month: "long", day: "numeric" };
// Format: "19, February" as per your dateElement requirement [cite: 5]
dateElement.textContent = currentDate.getDate() + ', ' + currentDate.toLocaleString("en-US", { month: "long" });

// 2. Helper function to map weather descriptions to 'weather-icons' classes
const getIconClass = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes("rain")) return "wi wi-day-rain";
    if (desc.includes("cloud")) return "wi wi-day-cloudy";
    if (desc.includes("snow")) return "wi wi-day-snow";
    if (desc.includes("thunderstorm")) return "wi wi-day-lightning";
    if (desc.includes("clear")) return "wi wi-day-sunny";
    return "wi wi-day-cloudy"; // Default icon
};

// 3. Form Submit Event Listener
weatherForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const location = search.value;
    
    // Initial UI State (Loading)
    locationElement.textContent = "Loading...";
    tempElement.textContent = "";
    weatherCondition.textContent = "";
    weatherIcon.className = "";

    try {
        // Fetch from the /weather endpoint in app1.js
        const response = await fetch(`/weather?address=${encodeURIComponent(location)}`);
        const data = await response.json();

        if (data.error) {
            locationElement.textContent = data.error;
        } else {
            // Update UI with OpenWeatherMap data [cite: 3, 4]
            locationElement.textContent = data.name;
            
            // Convert Kelvin to Celsius and fix to 1 decimal place
            const tempCelsius = (data.main.temp - 273.15).toFixed(1);
            tempElement.textContent = `${tempCelsius}°C`;
            
            const description = data.weather[0].description;
            weatherCondition.textContent = description.toUpperCase();
            
            // Apply the specific weather icon class 
            weatherIcon.className = getIconClass(description);
        }
    } catch (error) {
        locationElement.textContent = "Error fetching data. Please try again.";
        console.error("Fetch Error:", error);
    }
});
