import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  return (
    <div className="home-container">
      <h2>Welcome, {name}</h2>
      <p className="subtitle">Tourist Safety System Dashboard</p>

      <div className="card-container">
        <div className="card" onClick={() => navigate("/create-trip")}>
          <h3>Create Trip</h3>
          <p>Register a new travel and generate Digital Tourist ID</p>
        </div>

        <div className="card" onClick={() => navigate("/profile")}>
          <h3>Profile</h3>
          <p>View your personal and identity details</p>
        </div>

        <div className="card" onClick={() => navigate("/feedback")}>
          <h3>Feedback</h3>
          <p>Share your travel experience and suggestions</p>
        </div>
      </div>
    </div>
  );
}

export default Home;