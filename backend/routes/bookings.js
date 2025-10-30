module.exports = (bookings) => {
  const express = require('express');
  const router = express.Router();

  let services = [
    { _id: '1', name: 'Home Cleaning' },
    { _id: '2', name: 'Salon for Women' },
    { _id: '3', name: 'Salon for Men' }
  ];

  // GET all bookings (user)
  router.get('/', (req, res) => {
    res.json(bookings);
  });

  // POST a new booking
  router.post('/', (req, res) => {
    const { serviceId, date, time, address, user } = req.body;

    const service = services.find(s => s._id === serviceId);
    const serviceName = service ? service.name : 'Unknown Service';

    const newBooking = {
      _id: Date.now().toString(),
      serviceId,
      serviceName,
      date,
      time,
      address,
      user: user || 'Suraj',
    };

    bookings.push(newBooking);
    res.json(newBooking);
  });

  return router;
};
