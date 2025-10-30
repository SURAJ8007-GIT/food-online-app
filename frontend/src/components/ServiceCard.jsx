import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <div style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <p>Price: ₹{service.price}</p>
      <Link to={`/my-bookings`}>Book Now</Link>
    </div>
  );
}
