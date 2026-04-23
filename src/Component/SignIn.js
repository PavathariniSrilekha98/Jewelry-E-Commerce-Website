import React, { useState } from 'react';
import './Jewel.css'; // Assuming this already exists

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Add actual sign-in logic here
    setMessage('✅ Sign-In successful!');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="form-container">
      <h2 className="text-center mb-4">🔐 Sign In</h2>
      {message && <div className="alert alert-success text-center">{message}</div>}
      <form onSubmit={handleSubmit} className="form-box">
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>
        <button type="submit" className="btn btn-dark w-100">Sign In</button>
      </form>
    </div>
  );
};

export default SignIn;