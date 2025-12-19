import React from "react";
import { useEffect, useState } from "react";
import { API } from "../services/api";

export default function Clients() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    API.get("/clients").then((res) => setClients(res.data));
  }, []);

  return (
    <div className="section">
      <h2>Happy Clients</h2>

      <div className="card-container">
        {clients.map((c) => (
          <div className="card" key={c._id}>
            <img src={c.image} alt="" />
            <p>{c.description}</p>
            <h4>{c.name}</h4>
            <small>{c.designation}</small>
          </div>
        ))}
      </div>
    </div>
  );
}