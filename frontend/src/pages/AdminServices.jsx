import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function AdminServices() {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const token = JSON.parse(localStorage.getItem("userInfo"))?.token;

  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const addService = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post(
        "/services",
        { name, description: desc, price, category },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Service added!");
      setName(""); setDesc(""); setPrice(""); setCategory("");
      fetchServices();
    } catch (err) {
      setMessage(err.response?.data?.message || "Error adding service");
    }
  };

  const deleteService = async (id) => {
    try {
      await api.delete(`/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchServices();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Admin Services</h2>
      {message && <p>{message}</p>}
      <form onSubmit={addService}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} required />
        <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
        <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} required />
        <button type="submit">Add Service</button>
      </form>

      <h3>Existing Services</h3>
      <ul>
        {services.map(s => (
          <li key={s._id}>
            {s.name} - ₹{s.price} <button onClick={() => deleteService(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminServices;
