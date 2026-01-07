import "./App.css";
import { useState } from "react";

function App() {
  const [trips, setTrips] = useState([]);
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");

  const addTrip = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3001/add-trip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ destination, date })
    });

    setTrips([...trips, `Trip to ${destination} on ${date}`]);
    setDestination("");
    setDate("");
  };

  return (
    <div>
      <header>
        <h1>Travel Planner</h1>
      </header>

      <section className="new">
        <h2>Plan Your Next Adventure</h2>
        <p>Organize trips, set goals, and explore destinations.</p>
      </section>

      <section className="plan-section">
        <h2>Create a New Trip</h2>
        <form onSubmit={addTrip}>
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter destination"
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <button>Add Trip</button>
        </form>

        <ul>
          {trips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>

      <footer>
        <p>Travel Planner</p>
      </footer>
    </div>
  );
}

export default App;

