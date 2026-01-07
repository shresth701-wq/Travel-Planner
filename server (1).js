const express = require("express");
const app = express();
const path = require("path");

app.use(express.json());
app.use(express.static("public"));

let trips = [];

// Add Trip API
app.post("/add-trip", (req, res) => {
    const { destination, date } = req.body;

    if (!destination || !date) {
        return res.status(400).json({ message: "All fields required" });
    }

    const trip = { destination, date };
    trips.push(trip);

    res.json({ message: "Trip added", trips });
});

// Get Trips API
app.get("/trips", (req, res) => {
    res.json(trips);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
