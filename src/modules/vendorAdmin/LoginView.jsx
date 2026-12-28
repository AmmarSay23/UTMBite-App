import React, { useState } from 'react';
import { authenticateUser, DEMO_USERS } from './authService';

// Module 3: Vendor & Administrator (Ammar Sayed - A24MJ3027)
export default function LoginView({ onLogin }) {
  const [email, setEmail] = useState('student@graduate.utm.my');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = authenticateUser(email, password);
    if (res.error) return setError(res.error);
    setError('');
    onLogin(res.user);
  };

  return (
    <div className="login-wrap">
      <div className="card login-card">
        <h1>UTMBite</h1>
        <p className="muted">Campus Food Pre-Ordering Application</p>
        <form onSubmit={handleSubmit} className="stack">
          <label>UTM / Staff Email</label>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label>Password</label>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="error-text">{error}</p>}
          <button className="btn btn-primary" type="submit">Login</button>
        </form>
        <div className="demo-box">
          <strong>Quick Demo Accounts (password: password123):</strong>
          <div className="row-gap" style={{ marginTop: 6, flexWrap: 'wrap' }}>
            {DEMO_USERS.map((u) => (
              <button key={u.userID} type="button" className="btn btn-sm btn-outline" onClick={() => onLogin(u)}>
                Enter as {u.role}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
