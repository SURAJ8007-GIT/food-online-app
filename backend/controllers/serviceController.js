const Service = require('../models/Service');

// @desc Get all services
// @route GET /api/services
// @access Public
const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create new service (Admin)
// @route POST /api/services
// @access Private/Admin
const createService = async (req, res) => {
  const { name, description, price, category } = req.body;

  try {
    const service = await Service.create({ name, description, price, category });
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Update service (Admin)
// @route PUT /api/services/:id
// @access Private/Admin
const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    Object.assign(service, req.body);
    await service.save();
    res.json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Delete service (Admin)
// @route DELETE /api/services/:id
// @access Private/Admin
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });

    await service.remove();
    res.json({ message: 'Service removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getServices, createService, updateService, deleteService };
