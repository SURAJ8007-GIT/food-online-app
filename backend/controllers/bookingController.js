const Booking = require('../models/Booking');

// @desc Create new booking
// @route POST /api/bookings
// @access Private/User
const createBooking = async (req, res) => {
  const { service, date, address } = req.body;

  try {
    const booking = await Booking.create({
      user: req.user._id,
      service,
      date,
      address,
    });
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Get logged-in user's bookings
// @route GET /api/bookings/mybookings
// @access Private/User
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('service');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Get all bookings (Admin)
// @route GET /api/bookings
// @access Private/Admin
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('user').populate('service');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getUserBookings, getAllBookings };
