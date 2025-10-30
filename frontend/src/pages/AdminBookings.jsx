import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const token = JSON.parse(localStorage.getItem("userInfo"))?.token;

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBookings(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchBookings();
  }, [token]);

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>All Bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      <ul>
        {bookings.map(b => (
          <li key={b._id}>
            User: {b.user.name} | Service: {b.service.name} | Date: {new Date(b.date).toLocaleString()} | Address: {b.address}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminBookings;
