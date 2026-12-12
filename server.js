
const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api/weather", async (req, res) => {

    try {

        const location = req.query.q;

        if (!location) {
            return res.status(400).json({
                error: "Location is required"
            });
        }

        const apiKey = process.env.WEATHER_API_KEY;

        const url = new URL(
            "https://api.weatherapi.com/v1/forecast.json"
        );

        url.searchParams.set("key", apiKey);
        url.searchParams.set("q", location);
        url.searchParams.set("days", "5");

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        res.json(data);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Weather server error"
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
