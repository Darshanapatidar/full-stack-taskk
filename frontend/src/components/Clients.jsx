import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Landing.css";

export default function Clients() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    api.get("/clients").then(res => setClients(res.data));
  }, []);

  return (
    <div className="section container">
      <h2>Happy Clients</h2>

      <div className="clients-grid">
        {clients.map(c => (
          <div className="client-card" key={c._id}>
            <img src={c.imageUrl} alt="" />
            <p>{c.description}</p>
            <strong>{c.name}</strong>
            <br />
            <small>{c.designation}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
