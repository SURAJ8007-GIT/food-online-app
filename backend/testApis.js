const axios = require('axios');

const baseURL = "http://localhost:5000/api";

async function runTests() {
  let token;
  let userId;
  let serviceId;
  let bookingId;

  try {
    console.log("===== USER REGISTRATION =====");
    try {
      const register = await axios.post(`${baseURL}/auth/register`, {
        name: "Suraj",
        email: "suraj@example.com", // change email if already exists
        password: "123456",
        role: "user"
      });
      console.log("Register Response:", register.data);
      token = register.data.token;
      userId = register.data._id;
    } catch (err) {
      if (err.response && err.response.data.message === "User already exists") {
        console.log("User already exists, skipping registration.");
      } else {
        throw err;
      }
    }

    console.log("\n===== USER LOGIN =====");
    const login = await axios.post(`${baseURL}/auth/login`, {
      email: "suraj@example.com",
      password: "123456"
    });
    console.log("Login Response:", login.data);
    token = login.data.token;
    userId = login.data._id;

    console.log("\n===== GET PROFILE =====");
    const profile = await axios.get(`${baseURL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Profile Response:", profile.data);

    console.log("\n===== CREATE SERVICE =====");
    const createService = await axios.post(`${baseURL}/services`, {
      name: "Home Cleaning",
      description: "Clean your home top to bottom",
      price: 500
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Create Service Response:", createService.data);
    serviceId = createService.data._id;

    console.log("\n===== GET ALL SERVICES =====");
    const allServices = await axios.get(`${baseURL}/services`);
    console.log("All Services:", allServices.data);

    console.log("\n===== UPDATE SERVICE =====");
    const updateService = await axios.put(`${baseURL}/services/${serviceId}`, {
      price: 600
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Update Service Response:", updateService.data);

    console.log("\n===== CREATE BOOKING =====");
    const createBooking = await axios.post(`${baseURL}/bookings`, {
      serviceId: serviceId,
      date: "2025-10-26",
      address: "123, My Street, City"
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Create Booking Response:", createBooking.data);
    bookingId = createBooking.data._id;

    console.log("\n===== GET ALL BOOKINGS =====");
    const allBookings = await axios.get(`${baseURL}/bookings`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("All Bookings:", allBookings.data);

    console.log("\n===== UPDATE BOOKING =====");
    const updateBooking = await axios.put(`${baseURL}/bookings/${bookingId}`, {
      date: "2025-10-27"
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Update Booking Response:", updateBooking.data);

    console.log("\n===== DELETE BOOKING =====");
    const deleteBooking = await axios.delete(`${baseURL}/bookings/${bookingId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Delete Booking Response:", deleteBooking.data);

    console.log("\n===== DELETE SERVICE =====");
    const deleteService = await axios.delete(`${baseURL}/services/${serviceId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("Delete Service Response:", deleteService.data);

    console.log("\n✅ All tests completed successfully!");

  } catch (err) {
    console.error("Error:", err.response ? err.response.data : err.message);
  }
}

runTests();
