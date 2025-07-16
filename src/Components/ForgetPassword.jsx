import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from '../Footer';

const ForgotPassword = () => {
  const [emailOrContact, setEmailOrContact] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

     try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/forget-password`, {
        emailOrContact,
      });
      const token = res.data.token;
      navigate(`/reset-password?token=${token}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.');
    }
  };

  return (
    <>
      {/* Inline Styles */}
      <style>{`
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .submit-btn {
          background-color: #c82333;
          color: #fff;
          font-weight: 600;
          font-size: 16px;
          border: none;
          border-radius: 6px;
          padding: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .submit-btn:hover {
          background-color: #b11f2c;
          transform: scale(1.02);
        }

        input:focus {
          border-color: #c82333;
          box-shadow: 0 0 0 3px rgba(200, 35, 51, 0.15);
        }
      `}</style>

      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Forgot Password</h2>
          <p style={styles.subtitle}>
            Enter the email or mobile number you used to Sign&nbsp;In for your <strong>Harmony</strong> account.
          </p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              placeholder="Enter mobile number or email"
              value={emailOrContact}
              onChange={(e) => setEmailOrContact(e.target.value)}
              required
              style={styles.input}
            />
            <button type="submit" className="submit-btn">Continue</button>
          </form>

          {error && <p style={styles.error}>{error}</p>}

          <p style={styles.loginLink}>
            Back to{' '}
            <span onClick={() => navigate('/login')} style={styles.link}>
              Login
            </span>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

const styles = {
  container: {
    minHeight: '75vh',
    width: '100vw',
    background: 'linear-gradient(145deg, #ffffff, #f7f7f7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    boxSizing: 'border-box',
  },
  card: {
    background: '#fff',
    padding: '48px 40px',
    borderRadius: '14px',
    width: '100%',
    maxWidth: '500px',
    minHeight: '390px',
    boxShadow: '0 12px 28px rgba(0,0,0,0.12)',
    fontFamily: 'Segoe UI, sans-serif',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  title: {
    fontSize: '30px',
    fontWeight: 700,
    marginBottom: '10px',
    textAlign: 'center',
    color: '#222',
  },
  subtitle: {
    fontSize: '15.5px',
    color: '#555',
    marginBottom: '28px',
    textAlign: 'center',
    lineHeight: 1.6,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    marginBottom: '16px',
  },
  input: {
    padding: '13px',
    fontSize: '15.5px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    outline: 'none',
    transition: 'border 0.2s ease, box-shadow 0.2s ease',
  },
  error: {
    color: 'red',
    marginTop: '10px',
    textAlign: 'center',
    fontSize: '14px',
  },
  loginLink: {
    marginTop: '16px',
    fontSize: '15px',
    textAlign: 'center',
    color: '#555',
  },
  link: {
    color: '#2162a1',
    cursor: 'pointer',
    textDecoration: 'underline',
    fontWeight: 600,
    transition: 'color 0.2s ease',
  },
};

export default ForgotPassword;
