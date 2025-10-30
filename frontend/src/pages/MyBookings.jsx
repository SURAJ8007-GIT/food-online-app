import React, { useEffect, useState } from 'react';
import { getBookings } from '../api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem('token');
      const data = await getBookings(token);
      setBookings(data);
    };
    fetchBookings();
  }, []);

  return (
    <div>
      <h2>My Bookings</h2>
      <ul>
        {bookings.map((b) => (
          <li key={b._id}>
            {b.serviceName} on {b.date} at {b.time} - {b.address}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyBookings;
