import React from "react";
import { useEffect, useState } from "react";
import { API } from "../services/api";

export default function Admin() {
  const [project, setProject] = useState({});
  const [client, setClient] = useState({});
  const [contacts, setContacts] = useState([]);
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    API.get("/contacts").then(res => setContacts(res.data));
    API.get("/subscribers").then(res => setSubs(res.data));
  }, []);

  return (
    <div className="section">
      <h2>Admin Panel</h2>

      <h3>Add Project</h3>
      <input placeholder="Image URL" onChange={e => setProject({...project, image:e.target.value})}/>
      <input placeholder="Name" onChange={e => setProject({...project, name:e.target.value})}/>
      <input placeholder="Description" onChange={e => setProject({...project, description:e.target.value})}/>
      <button onClick={() => API.post("/projects", project)}>Add Project</button>

      <h3>Add Client</h3>
      <input placeholder="Image URL" onChange={e => setClient({...client, image:e.target.value})}/>
      <input placeholder="Name" onChange={e => setClient({...client, name:e.target.value})}/>
      <input placeholder="Description" onChange={e => setClient({...client, description:e.target.value})}/>
      <input placeholder="Designation" onChange={e => setClient({...client, designation:e.target.value})}/>
      <button onClick={() => API.post("/clients", client)}>Add Client</button>

      <h3>Contact Forms</h3>
      {contacts.map(c => (
        <p key={c._id}>{c.name} - {c.email}</p>
      ))}

      <h3>Subscribers</h3>
      {subs.map(s => (
        <p key={s._id}>{s.email}</p>
      ))}
    </div>
  );
}