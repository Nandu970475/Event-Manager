import React, { useState, useEffect } from "react";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const API = "http://localhost:5000";

  // ===== AUTH =====

  const signup = async () => {
    try {
      const res = await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        setPage("login");
        setUsername("");
        setPassword("");
      }
    } catch (error) {
      console.error(error);
      alert("Signup failed! Backend not reachable.");
    }
  };

  const login = async () => {
    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        setPage("home");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Login failed! Backend not reachable.");
    }
  };

  // ===== EVENTS =====

  const fetchEvents = async () => {
    try {
      const res = await fetch(`${API}/events`);
      const data = await res.json();
      setEvents(data);
    } catch (error) {
      console.error(error);
      alert("Cannot load events");
    }
  };

  useEffect(() => {
    if (page === "home") fetchEvents();
  }, [page]);

  const addEvent = async () => {
    try {
      await fetch(`${API}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, date })
      });

      setTitle("");
      setDate("");
      fetchEvents();
    } catch (error) {
      console.error(error);
      alert("Failed to add event");
    }
  };

  const deleteEvent = async (id) => {
    try {
      await fetch(`${API}/events/${id}`, {
        method: "DELETE"
      });
      fetchEvents();
    } catch (error) {
      console.error(error);
      alert("Failed to delete event");
    }
  };

  // ===== UI =====

  if (page === "login") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Login</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <br />
        <button onClick={login}>Login</button>
        <p onClick={() => setPage("signup")} style={{ cursor: "pointer" }}>
          Create Account
        </p>
      </div>
    );
  }

  if (page === "signup") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Signup</h2>
        <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <br />
        <button onClick={signup}>Signup</button>
        <p onClick={() => setPage("login")} style={{ cursor: "pointer" }}>
          Back to Login
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome, {user?.username}</h2>
      <button onClick={() => setPage("login")}>Logout</button>

      <h3>Add Event</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <button onClick={addEvent}>Add</button>

      <h3>Events</h3>
      <ul>
        {events.map(e => (
          <li key={e.id}>
            {e.title} - {e.date}
            <button onClick={() => deleteEvent(e.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;