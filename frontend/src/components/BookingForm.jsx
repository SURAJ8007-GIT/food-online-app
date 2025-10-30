import React, { useState, useEffect } from 'react';
import * as API from '../api';

const BookingForm = () => {
  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      const data = await API.getServices();
      setServices(data);
    };
    fetchServices();
  }, []);

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const response = await API.createBooking({ serviceId, date, time, address, user: 'Suraj' });
      console.log('Booking created:', response);
      alert('Booking successful');
    } catch (error) {
      console.error('Booking error:', error);
      alert('Booking failed');
    }
  };

  return (
    <div>
      <h2>Book a Service</h2>
      <form onSubmit={handleBooking}>
        <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
          <option value="">Select Service</option>
          {services.map((s) => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button type="submit">Book</button>
      </form>
    </div>
  );
};

export default BookingForm;
