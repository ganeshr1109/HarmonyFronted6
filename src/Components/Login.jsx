import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ emailOrContact: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.emailOrContact || !form.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);

      try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailOrContact: form.emailOrContact,
          password: form.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Invalid credentials');
        setLoading(false);
        return;
      }

      // ✅ Store user and token in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      alert('Login successful');
      navigate('/profile'); // 👉 redirect to Profile
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleSubmit} className="login-form">
          <label>Email or Contact Number</label>
          <input
            type="text"
            name="emailOrContact"
            value={form.emailOrContact}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            New user?{' '}
            <span onClick={() => navigate('/registration')} className="login-link">
              Create an account
            </span>
          </p>
          <p className="login-link" onClick={() => navigate('/forget-password')}>
  Forget password?
</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
