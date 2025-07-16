import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Login.css';
import { AiOutlineEye } from 'react-icons/ai';
import Footer from '../Footer';
import Swal from 'sweetalert2'; // ✅ import sweetalert2

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ emailOrContact: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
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
      });;

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Invalid credentials');
        setLoading(false);
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // ✅ Success Alert
      Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome back!',
        showConfirmButton: false,
        timer: 1500,
        position: 'top-end',
        toast: true,
      }).then(() => {
        navigate('/');
      });

    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const wrapperStyle = {
    width: "100vw",
    position: "relative",
    left: 0,
    margin: 0,
    padding: 0,
  };

  const sectionStyle = {
    width: "100%",
  };
const goToPrivacy = () => {
    navigate('/privacy');
  };
  const goToRefundPolicy = () => {
    navigate('/RefundPolicy');
  };
   const goToTandP = () => {
    navigate('/TandP');
  };
  return (
    <>
      <div className="login-wrapper">
        <div className="login-box">
          <h2 className="login-title">Sign In</h2>

          {error && <p className="login-error">{error}</p>}

          <form className="login-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="emailOrContact"
              placeholder="Enter mobile number or email"
              value={form.emailOrContact}
              onChange={handleChange}
            />

            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
              />
              <span
                className="eye-icon"
                onMouseEnter={() => setShowPassword(true)}
                onMouseLeave={() => setShowPassword(false)}
              >
                <AiOutlineEye />
              </span>
            </div>

            <div className="forgot-link">
              <span onClick={() => navigate('/forget-password')}>Forgot password?</span>
            </div>

            <div className="new-user">
              New Customer <span onClick={() => navigate('/registration')}>Register Here</span>
            </div>

            <button className="continue-btn" type="submit" disabled={loading}>
              {loading ? 'Please wait...' : 'Continue'}
            </button>
          </form>

          <div className="terms">
            By continuing, you agree to Harmony{' '}
             <a onClick={goToTandP} >Terms and Condition</a>,{' '}
            <a onClick={goToPrivacy} >Privacy Policy</a> and{' '}
            <a onClick={goToRefundPolicy} >Refund Policy</a>
            
          </div>
        </div>
      </div>

      <div style={wrapperStyle}>
        <div style={sectionStyle}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Login;

