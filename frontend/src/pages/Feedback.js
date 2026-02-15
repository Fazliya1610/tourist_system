
import React, { useState } from "react";
import "./Feedback.css";

function Feedback() {
  const name = localStorage.getItem("name");

  const [feedback, setFeedback] = useState({
    rating: "",
    comments: ""
  });

  const handleChange = (e) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // For now, just display feedback (DB integration comes later)
    console.log("Feedback Submitted:", feedback);

    alert("Thank you for your feedback!");
    setFeedback({ rating: "", comments: "" });
  };

  return (
    <div className="feedback-container">
      <h2>Feedback</h2>
      <p className="subtitle">We value your feedback, {name}</p>

      <form onSubmit={handleSubmit}>
        <label>Rating</label>
        <select
          name="rating"
          value={feedback.rating}
          onChange={handleChange}
          required
        >
          <option value="">Select rating</option>
          <option value="1">1 - Very Poor</option>
          <option value="2">2 - Poor</option>
          <option value="3">3 - Average</option>
          <option value="4">4 - Good</option>
          <option value="5">5 - Excellent</option>
        </select>

        <label>Comments</label>
        <textarea
          name="comments"
          placeholder="Enter your feedback here..."
          value={feedback.comments}
          onChange={handleChange}
          rows="4"
          required
        />

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
}

export default Feedback;