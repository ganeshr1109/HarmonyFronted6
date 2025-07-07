import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Registration.css';
import Footer from '../Footer';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    contact: '',
    address: '',
    state: '',
    city: '',
    pincode: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fields = Object.values(form);
    if (fields.some(field => !field.trim())) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullname: form.username,
          email: form.email,
          password: form.password,
          contact_number: form.contact,
          address: form.address,
          state: form.state,
          city: form.city,
          pincode: form.pincode
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Registration failed');
        setLoading(false);
        return;
      }

      alert('Registration successful');
      navigate('/login');
    } catch (err) {
      setError('Something went wrong. Try again.');
      setLoading(false);
    }
  };

  return (
    <>
    <div className="reg-wrapper">
      <form className="reg-form" onSubmit={handleSubmit}> 
        <h2>Create Your Account</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="reg-row">
          <div className="reg-field">
            <label>Full Name</label>
            <input type="text" name="username" value={form.username} onChange={handleChange} required />
          </div>
          <div className="reg-field">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
        </div>

        <div className="reg-row">
          <div className="reg-field">
            <label>Contact Number</label>
            <input type="text" name="contact" value={form.contact} onChange={handleChange} required />
          </div>
          <div className="reg-field">
            <label>Address</label>
            <input type="text" name="address" value={form.address} onChange={handleChange} required />
          </div>
        </div>

        <div className="reg-row">
          <div className="reg-field">
            <label>State</label>
            <input type="text" name="state" value={form.state} onChange={handleChange} required />
          </div>
          <div className="reg-field">
            <label>City</label>
            <input type="text" name="city" value={form.city} onChange={handleChange} required />
          </div>
        </div>

        <div className="reg-row">
          <div className="reg-field">
            <label>Pincode</label>
            <input type="text" name="pincode" value={form.pincode} onChange={handleChange} required />
          </div>
          <div className="reg-field">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit" className="reg-button" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>

        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          Already have an account?{' '}
          <span onClick={() => navigate('/login')} style={{ color: '#2874f0', cursor: 'pointer', textDecoration: 'underline' }}>
            Login
          </span>
        </div>
      </form>
    </div>
    <Footer/>
    </>
  );
};

export default Register;
