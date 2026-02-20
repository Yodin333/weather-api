const weatherForm = document.querySelector('.weatherLocation');
const search = document.querySelector('.input-field');
const weatherIcon = document.querySelector('.weatherIcon i');
const weatherCondition = document.querySelector('.weatherCondition');
const tempElement = document.querySelector('.temperature span');
const locationElement = document.querySelector('.place');
const dateElement = document.querySelector('.date');


const currentDate = new Date();
const options = { day: "numeric", month: "long" };
dateElement.textContent = currentDate.toLocaleDateString("en-US", options);

const getIconClass = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes("rain")) return "wi wi-day-rain";
    if (desc.includes("cloud")) return "wi wi-day-cloudy";
    if (desc.includes("snow")) return "wi wi-day-snow";
    if (desc.includes("thunderstorm")) return "wi wi-day-lightning";
    if (desc.includes("clear")) return "wi wi-day-sunny";
    return "wi wi-day-cloudy"; // Default icon
};

weatherForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const location = search.value;
    
    locationElement.textContent = "Loading...";
    tempElement.textContent = "";
    weatherCondition.textContent = "";
    weatherIcon.className = "";

    try {
        const response = await fetch(`/weather?address=${encodeURIComponent(location)}`);
        const data = await response.json();

        if (data.error) {
            // 2. Clear "Loading..." if the backend sends an error
            locationElement.textContent = data.error;
            tempElement.textContent = ""; 
            weatherCondition.textContent = "";
        } else {
            // 3. Update UI with Success Data
            locationElement.textContent = data.name;
            const tempCelsius = (data.main.temp - 273.15).toFixed(1);
            tempElement.textContent = `${tempCelsius}°C`;
            const description = data.weather[0].description;
            weatherCondition.textContent = description.toUpperCase();
            weatherIcon.className = getIconClass(description);
        }
    } catch (error) {

        locationElement.textContent = "Unable to connect to the server.";
        tempElement.textContent = "";
        weatherCondition.textContent = "";
        console.error("Fetch Error:", error);
    }
});