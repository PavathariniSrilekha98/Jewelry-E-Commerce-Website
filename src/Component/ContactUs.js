import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    feedback: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('✅ Complaint submitted successfully.');
    setFormData({ email: '', phone: '', feedback: '' });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h3 className="text-center mb-4">📞 Contact Us</h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Email address (Required)</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="e.g. example@mail.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Phone Number (Optional)</label>
            <input
              type="tel"
              className="form-control"
              name="phone"
              placeholder="e.g. 9876543210"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group mb-4">
            <label>Feedback / Complaint (Required)</label>
            <textarea
              className="form-control"
              name="feedback"
              rows="4"
              placeholder="Write your feedback or complaint here..."
              value={formData.feedback}
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-dark">
              Submit Complaint
            </button>
          </div>
        </form>

        {message && <div className="alert alert-success mt-4 text-center">{message}</div>}
      </div>
    </div>
  );
};

export default ContactUs;