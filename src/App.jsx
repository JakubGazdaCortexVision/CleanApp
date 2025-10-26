import React, { useState } from "react";
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div style={{ background: "#f2f2f2", minHeight: "100vh", display: "grid", placeItems: "center" }}>
      {!loggedIn ? (
        <div style={{ background: "white", padding: 30, borderRadius: 16, width: 400 }}>
          <h2 style={{ color: "#8C3253", textAlign: "center" }}>Cortex Vision Hospital Suite</h2>
          <form onSubmit={(e) => { e.preventDefault(); setLoggedIn(true); }}>
            <div style={{ marginBottom: 10 }}>
              <label>Username</label>
              <input value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }} />
            </div>
            <div style={{ marginBottom: 10 }}>
              <label>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: "100%", padding: 8, borderRadius: 8, border: "1px solid #ccc" }} />
            </div>
            <button type="submit" style={{ background: "#8C3253", color: "white", padding: "10px 15px", borderRadius: 8, width: "100%", border: "none" }}>Login</button>
          </form>
        </div>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h2>Welcome, Dr. {username || "—"}</h2>
          <button onClick={() => setLoggedIn(false)} style={{ marginTop: 20, padding: "8px 16px", borderRadius: 8, border: "1px solid #8C3253", color: "#8C3253" }}>Logout</button>
        </div>
      )}
    </div>
  );
}
