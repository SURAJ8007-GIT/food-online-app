const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:3004' })); // frontend URL
app.use(bodyParser.json());

// Import routes
const authRoutes = require('./routes/auth');
const serviceRoutes = require('./routes/services');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/urban_company', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully!'))
.catch(err => console.log(err));

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
