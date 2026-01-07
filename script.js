function addTravel() {
    const place = document.getElementById("place").value;
    const date = document.getElementById("date").value;
    const budget = document.getElementById("budget").value;

    if (!place || !date || !budget) {
        alert("Please fill all fields");
        return;
    }

    fetch("http://localhost:3000/travels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ place, date, budget })
    })
    .then(() => {
        document.getElementById("place").value = "";
        document.getElementById("date").value = "";
        document.getElementById("budget").value = "";
        loadTravels();
    });
}

function loadTravels() {
    fetch("http://localhost:3000/travels")
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("travelTable");
            table.innerHTML = "";

            data.forEach(t => {
                table.innerHTML += `
                    <tr>
                        <td>${t.place}</td>
                        <td>${t.date}</td>
                        <td>${t.budget}</td>
                    </tr>
                `;
            });
        });
}

loadTravels();
