import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Landing.css";

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.get("/projects").then(res => setProjects(res.data));
  }, []);

  return (
    <div className="section container">
      <h2>Our Projects</h2>

      <div className="projects-grid">
        {projects.map(p => (
          <div className="project-card" key={p._id}>
            <img src={p.imageUrl} alt="" />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}
