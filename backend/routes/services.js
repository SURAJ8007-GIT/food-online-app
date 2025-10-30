const express = require('express');
const router = express.Router();

// Pre-filled services
let services = [
  { _id: '1', name: 'Home Cleaning', description: 'Full home cleaning including kitchen and bathrooms', price: 500 },
  { _id: '2', name: 'Salon for Women', description: 'Haircut, styling, and beauty services at home', price: 700 },
  { _id: '3', name: 'Salon for Men', description: 'Haircut, shaving, and grooming at your doorstep', price: 400 }
];

// GET all services
router.get('/', (req, res) => {
  res.json(services);
});

module.exports = router;
