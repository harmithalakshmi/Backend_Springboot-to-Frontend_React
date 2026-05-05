import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/hello")
      .then((response) => response.text())
      .then((data) => setMessage(data));
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1>🌐 Spring Boot + React</h1>
        <h2>Backend Message</h2>

        <p className="message">{message}</p>

        {/* 👇 ADD BUTTON HERE */}
        <button
          onClick={() => {
            fetch("http://localhost:8080/api/hello")
              .then((res) => res.text())
              .then((data) => setMessage(data));
          }}
        >
          Refresh
        </button>

      </div>
    </div>
  );
}

export default App;