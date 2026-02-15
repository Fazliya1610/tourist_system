

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kycNumber: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form,
        { headers: { "Content-Type": "application/json" } }
      );

      // Store ALL required user details
      localStorage.setItem("profileId", res.data.profileId);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("phone", res.data.phone);
      localStorage.setItem("kycNumber", res.data.kycNumber);
      localStorage.setItem("emergencyContact", res.data.emergencyContact);

      navigate("/home");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <h2>Tourist Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="kycNumber"
          placeholder="Aadhaar / Passport"
          value={form.kycNumber}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;