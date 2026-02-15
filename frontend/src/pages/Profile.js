
import React from "react";
import "./Profile.css";

function Profile() {
  const profileId = localStorage.getItem("profileId");
  const name = localStorage.getItem("name");
  const phone = localStorage.getItem("phone");
  const kycNumber = localStorage.getItem("kycNumber");
  const emergencyContact = localStorage.getItem("emergencyContact");

  return (
    <div className="profile-container">
      <h2>Tourist Profile</h2>

      <div className="profile-card">
        <div className="profile-row">
          <span className="label">Profile ID</span>
          <span className="value">{profileId}</span>
        </div>

        <div className="profile-row">
          <span className="label">Name</span>
          <span className="value">{name}</span>
        </div>

        <div className="profile-row">
          <span className="label">KYC Number</span>
          <span className="value">{kycNumber}</span>
        </div>

        <div className="profile-row">
          <span className="label">Phone Number</span>
          <span className="value">{phone}</span>
        </div>

        <div className="profile-row">
          <span className="label">Emergency Contact</span>
          <span className="value">{emergencyContact}</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;