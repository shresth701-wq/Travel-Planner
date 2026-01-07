const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

function readData() {
    if (!fs.existsSync("travels.json")) {
        fs.writeFileSync("travels.json", JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync("travels.json"));
}

function writeData(data) {
    fs.writeFileSync("travels.json", JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
    res.send("Travel Planner Backend Running");
});

app.get("/travels", (req, res) => {
    res.json(readData());
});

app.post("/travels", (req, res) => {
    const data = readData();

    const newTravel = {
        id: Date.now(),
        place: req.body.place,
        date: req.body.date,
        budget: req.body.budget
    };

    data.push(newTravel);
    writeData(data);

    res.json({ message: "Travel added" });
});

app.listen(PORT, () => {
    console.log("Server running on port 3000");
});
