import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const RegisterForm = () => {
  const { id } = useParams();  
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [event, setEvent] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:5000/events/${id}`)
      .then((res) => res.json())
      .then((data) => setEvent(data))
      .catch((err) => console.error("Error fetching event:", err));
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, eventId: id }),
      });
      if (!res.ok) throw new Error("Failed to register");
      alert("Registration successful!");
      setFormData({ name: "", email: "" });
    } catch (err) {
      console.error("Error registering:", err);
      alert("Failed to register.");
    }
  };

  if (!event) return <p>Loading event...</p>;

  return (
    <div>
      <h2>Register for {event.name}</h2>
      <p>Date: {event.date}</p>
      <form onSubmit={handleSubmit}>
        <input  type="text"  name="name"  placeholder="Your Name"  value={formData.name}  onChange={handleChange}  required />
        <input type="email" name="email"  placeholder="Your Email"  value={formData.email}  onChange={handleChange}  required />
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterForm;
