import React from "react";
import { useState } from "react";
import { API } from "../services/api";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const subscribe = async () => {
    await API.post("/subscribers", { email });
    alert("Subscribed Successfully");
    setEmail("");
  };

  return (
    <div className="section">
      <h2>Newsletter</h2>

      <input
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={subscribe}>Subscribe</button>
    </div>
  );
}
