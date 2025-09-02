import React, { useState } from "react";
import "./App.css";
import { supabase } from "./supabaseClient"; // import supabase

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: "",
    category: "",
    message: "",
    satisfaction: "",
    newsletter: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.rating) newErrors.rating = "Please select a rating";
    if (!formData.category) newErrors.category = "Please select a category";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!formData.satisfaction)
      newErrors.satisfaction = "Please select satisfaction level";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Insert into Supabase
      const { error } = await supabase.from("feedback").insert([formData]);

      if (error) {
        console.error("❌ Supabase error:", error.message);
        setStatus("❌ Failed to submit feedback. Please try again.");
      } else {
        console.log("✅ Feedback submitted:", formData);
        setStatus("✅ Feedback submitted successfully!");
        setIsSubmitted(true);

        // Reset form after 3 sec
        setTimeout(() => {
          setIsSubmitted(false);
          setStatus("");
          setFormData({
            name: "",
            email: "",
            rating: "",
            category: "",
            message: "",
            satisfaction: "",
            newsletter: false,
          });
        }, 3000);
      }
    }
  };

  if (isSubmitted) {
    return (
      <div className="app">
        <div className="success-message">
          <h2>Thank you for your feedback!</h2>
          <p>{status}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="feedback-container">
        <header className="form-header">
          <h1>Feedback Form</h1>
          <p>Help us improve by sharing your experience</p>
        </header>

        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? "error" : ""}
              placeholder="Enter your full name"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
              placeholder="Enter your email address"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="rating">Overall Rating *</label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              className={errors.rating ? "error" : ""}
            >
              <option value="">Select a rating</option>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very Good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? "error" : ""}
            >
              <option value="">Select a category</option>
              <option value="product">Product Quality</option>
              <option value="service">Customer Service</option>
              <option value="delivery">Delivery Experience</option>
              <option value="website">Website Experience</option>
              <option value="pricing">Pricing</option>
              <option value="other">Other</option>
            </select>
            {errors.category && <span className="error-message">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="satisfaction">Satisfaction Level *</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="satisfaction"
                  value="very-satisfied"
                  checked={formData.satisfaction === "very-satisfied"}
                  onChange={handleChange}
                />
                <span>Very Satisfied</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="satisfaction"
                  value="satisfied"
                  checked={formData.satisfaction === "satisfied"}
                  onChange={handleChange}
                />
                <span>Satisfied</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="satisfaction"
                  value="neutral"
                  checked={formData.satisfaction === "neutral"}
                  onChange={handleChange}
                />
                <span>Neutral</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="satisfaction"
                  value="dissatisfied"
                  checked={formData.satisfaction === "dissatisfied"}
                  onChange={handleChange}
                />
                <span>Dissatisfied</span>
              </label>
            </div>
            {errors.satisfaction && <span className="error-message">{errors.satisfaction}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? "error" : ""}
              placeholder="Please share your detailed feedback..."
              rows="5"
            />
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
              />
              <span>Subscribe to our newsletter for updates and special offers</span>
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Submit Feedback
          </button>
        </form>

        {status && (
          <p className={`status-message ${status.includes("✅") ? "success" : "error"}`}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
