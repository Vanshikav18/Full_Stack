import React from "react";
import { useEffect, useState } from "react";
import { API } from "../services/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    API.get("/projects").then((res) => setProjects(res.data));
  }, []);

  return (
    <div className="section">
      <h2>Our Projects</h2>

      <div className="card-container">
        {projects.map((p) => (
          <div className="card" key={p._id}>
            <img src={p.image} alt="" />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}