const express = require("express");
const hbs = require("hbs");
const path = require("path");
const weatherData = require("../utils/weatherData"); // Your updated fetch-based module

const port = process.env.PORT || 3000; 
const app = express();

const publicPath = path.join(__dirname,"../public");
const viewsPath = path.join(__dirname,"../templetes/views"); // Note: usually spelled 'templates'
const partialsPath = path.join(__dirname,"../templetes/partials");

app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath);
app.use(express.static(publicPath));

app.get("/", (req, res) => { 
    res.render("index", { title: "Weather App" }); 
});

// CHANGED: Added 'async' and 'try/catch'
app.get("/weather", async (req, res) => {
    const address = req.query.address;

    if (!address) {
        return res.status(400).send({ error: "Address is required" });
    }

    try {
        // Now we await the promise instead of passing a callback
        const data = await weatherData(address);
        res.send(data);
    } catch (error) {
        res.status(500).send({ error: "Unable to fetch weather data" });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
