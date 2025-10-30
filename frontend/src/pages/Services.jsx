import React, { useEffect, useState } from 'react';
import { getServices } from '../api';

const Services = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      const data = await getServices();
      setServices(data);
    };
    fetchServices();
  }, []);

  return (
    <div>
      <h2>Services</h2>
      <ul>
        {services.map((s) => (
          <li key={s._id}>
            {s.name} - {s.description} - ₹{s.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Services;
