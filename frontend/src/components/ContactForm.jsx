import React from "react";
import { useState } from "react";
import { API } from "../services/api";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    city: "",
  });

  const submitForm = async () => {
    await API.post("/contacts", form);
    alert("Contact form submitted");
    setForm({ name: "", email: "", mobile: "", city: "" });
  };

  return (
    <div className="section">
      <h2>Contact Us</h2>

      <input placeholder="Full Name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />

      <input placeholder="Mobile" value={form.mobile}
        onChange={(e) => setForm({ ...form, mobile: e.target.value })} />

      <input placeholder="City" value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })} />

      <button onClick={submitForm}>Submit</button>
    </div>
  );
}