import axios from 'axios';

const BASE_URL = "http://localhost:5000/api";

// Services
export const getServices = async () => {
    try {
        const res = await axios.get(`${BASE_URL}/services`);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

// Signup
export const signupUser = async (userData) => {
    try {
        const res = await axios.post(`${BASE_URL}/auth/signup`, userData);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}

// Login
export const loginUser = async (userData) => {
    try {
        const res = await axios.post(`${BASE_URL}/auth/login`, userData);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
}
  