import React from "react";
import Projects from "../components/Projects";
import Clients from "../components/Clients";
import ContactForm from "../components/ContactForm";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Landing Page</h1>
      <Projects />
      <Clients />
      <ContactForm />
      <Newsletter />
    </>
  );
}