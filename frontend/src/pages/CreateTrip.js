import React, { useState } from "react";
import axios from "axios";
import "./CreateTrip.css";

function CreateTrip() {
  const [trip, setTrip] = useState({
    source: "",
    destination: "",
    startDateTime: "",
    endDateTime: ""
  });

  const [createdTrip, setCreatedTrip] = useState(null);

  const profileId = localStorage.getItem("profileId");

  const handleChange = (e) => {
    setTrip({ ...trip, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/trip/create",
        {
          ...trip,
          profileId
        },
        { headers: { "Content-Type": "application/json" } }
      );

      setCreatedTrip(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Trip creation failed");
    }
  };

  return (
    <div className="trip-container">
      <h2>Create New Trip</h2>

      {!createdTrip ? (
        <form onSubmit={handleSubmit} className="trip-form">
          <input
            name="source"
            placeholder="Source Place"
            value={trip.source}
            onChange={handleChange}
            required
          />

          <input
            name="destination"
            placeholder="Destination Place"
            value={trip.destination}
            onChange={handleChange}
            required
          />

          <input
            type="datetime-local"
            name="startDateTime"
            value={trip.startDateTime}
            onChange={handleChange}
            required
          />

          <input
            type="datetime-local"
            name="endDateTime"
            value={trip.endDateTime}
            onChange={handleChange}
            required
          />

          <button type="submit">Create Trip</button>
        </form>
      ) : (
        <div className="trip-success">
          <h3>Trip Created Successfully</h3>

          <p><strong>Trip ID:</strong> {createdTrip.tripId}</p>
          <p><strong>Source:</strong> {createdTrip.source}</p>
          <p><strong>Destination:</strong> {createdTrip.destination}</p>
          <p>
            <strong>Start:</strong> {createdTrip.startDateTime}
          </p>
          <p>
            <strong>End:</strong> {createdTrip.endDateTime}
          </p>

          <p className="hash">
            <strong>Security Hash:</strong><br />
            {createdTrip.tripHash}
          </p>
        </div>
      )}
    </div>
  );
}

export default CreateTrip;