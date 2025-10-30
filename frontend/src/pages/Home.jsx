import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userInfo"));

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Urban Company</h1>
      {user ? (
        <>
          <p>Hello, <strong>{user.name}</strong>! You are logged in as <strong>{user.role}</strong>.</p>
          {user.role === "user" && (
            <>
              <button
                style={buttonStyle}
                onClick={() => navigate("/services")}
              >
                Explore Services
              </button>
              <button
                style={buttonStyle}
                onClick={() => navigate("/mybookings")}
              >
                My Bookings
              </button>
            </>
          )}
          {user.role === "admin" && (
            <>
              <button
                style={buttonStyle}
                onClick={() => navigate("/admin/services")}
              >
                Manage Services
              </button>
              <button
                style={buttonStyle}
                onClick={() => navigate("/admin/bookings")}
              >
                View All Bookings
              </button>
            </>
          )}
        </>
      ) : (
        <>
          <p>Get started by signing up or logging in.</p>
          <button
            style={buttonStyle}
            onClick={() => navigate("/signup")}
          >
            Signup
          </button>
          <button
            style={buttonStyle}
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </>
      )}
    </div>
  );
}

// Simple button style
const buttonStyle = {
  margin: "10px",
  padding: "10px 20px",
  cursor: "pointer",
  fontSize: "16px"
};

export default Home;
