document.getElementById("tripForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;

    const response = await fetch("/add-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination, date })
    });

    const data = await response.json();
    displayTrips(data.trips);
    this.reset();
});

async function loadTrips() {
    const response = await fetch("/trips");
    const trips = await response.json();
    displayTrips(trips);
}

function displayTrips(trips) {
    const list = document.getElementById("tripList");
    list.innerHTML = "";

    trips.forEach(trip => {
        const li = document.createElement("li");
        li.textContent = `Trip to ${trip.destination} on ${trip.date}`;
        list.appendChild(li);
    });
}

function showAlert(place) {
    alert("You selected: " + place);
}

loadTrips();
