module.exports = (bookings) => {
  const express = require('express');
  const router = express.Router();

  let users = [
    { _id: '1', name: 'Suraj', email: 'suraj@example.com', role: 'user' },
    { _id: '2', name: 'Anita', email: 'anita@example.com', role: 'user' },
    { _id: '3', name: 'Raj', email: 'raj@example.com', role: 'user' }
  ];

  // GET all users
  router.get('/users', (req, res) => {
    res.json(users);
  });

  // DELETE a user
  router.delete('/users/:id', (req, res) => {
    const userId = req.params.id;
    const userExists = users.find(u => u._id === userId);

    if (!userExists) {
      return res.status(404).json({ message: `User ${userId} not found` });
    }

    users = users.filter(u => u._id !== userId);
    res.json({
      message: `User ${userId} deleted successfully!`,
      remainingUsers: users // <- show updated list
    });
  });

  // GET all bookings (admin)
  router.get('/bookings', (req, res) => {
    res.json(bookings);
  });

  return router;
};
