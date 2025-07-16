import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Registration.css';
import Footer from '../Footer';
import Swal from 'sweetalert2'; // ✅ Import SweetAlert2

const citiesByState = {
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  Delhi: ["New Delhi", "Dwarka", "Rohini"]
};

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
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  /* ---------- handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'state') {
      setForm((prev) => ({ ...prev, state: value, city: '' }));
    } else if (name === 'pincode') {
      if (/^\d{0,6}$/.test(value)) {
        setForm((prev) => ({ ...prev, pincode: value }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }

    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Object.values(form).some((field) => !field.trim())) {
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
          pincode: form.pincode,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Registration failed');
        setLoading(false);
        return;
      }

      // ✅ Show success alert
      Swal.fire({
        icon: 'success',
        title: 'Registration Successful',
        text: 'You can now log in with your credentials.',
        showConfirmButton: false,
        timer: 1800,
        toast: true,
        position: 'top-end',
      }).then(() => {
        navigate('/login');
      });
    } catch (err) {
      setError('Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ---------- JSX ---------- */
  return (
    <>
      <div className="reg-wrapper">
        <form className="reg-form" onSubmit={handleSubmit}>
          <h2 className="reg-title">Customer Registration</h2>
          {error && <p className="error-text">{error}</p>}

          <input
            name="username"
            placeholder="Full Name"
            value={form.username}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email ID"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="contact"
            placeholder="Mobile Number"
            value={form.contact}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <input
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            required
          />

          <select name="state" value={form.state} onChange={handleChange} required>
            <option value="" disabled>Select State</option>
            {Object.keys(citiesByState).map((st) => (
              <option key={st}>{st}</option>
            ))}
          </select>

          <select name="city" value={form.city} onChange={handleChange} required>
            <option value="" disabled>Select City</option>
            {form.state &&
              citiesByState[form.state].map((ct) => (
                <option key={ct}>{ct}</option>
              ))}
          </select>

          <input
            name="pincode"
            placeholder="PIN Code"
            value={form.pincode}
            onChange={handleChange}
            maxLength={6}
            required
          />

          <p className="signin-link">
            Already a customer?{' '}
            <span onClick={() => navigate('/login')}>Sign in</span>
          </p>

          <button className="reg-button" type="submit" disabled={loading}>
            {loading ? 'Submitting…' : 'SUBMIT'}
          </button>
        </form>
      </div>

      {/* footer */}
      <div className="footer-full-wrapper">
        <Footer />
      </div>
    </>
  );
};

export default Register;
