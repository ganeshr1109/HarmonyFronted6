import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'; // ✅ import SweetAlert2
import Footer from '../Footer';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = new URLSearchParams(location.search).get('token');

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) return setError('Reset token is missing in the URL.');
    if (newPassword !== confirmPassword) return setError('Passwords do not match.');

    try {
      setLoading(true);
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/reset-password`, {
        token,
        newPassword,
      });

      // ✅ SweetAlert2 Success Toast
      Swal.fire({
        icon: 'success',
        title: 'Password Reset Successful',
        text: 'You can now log in with your new password.',
        toast: true,
        position: 'top-end',
        timer: 2000,
        showConfirmButton: false,
      }).then(() => {
        navigate('/login');
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Reset Password</h2>
          <p style={styles.subtitle}>
            Enter your new password to reset access to your Harmony account.
          </p>

          <form onSubmit={handleReset} style={styles.form}>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={styles.input}
            />
            <button
              type="submit"
              style={{
                ...styles.button,
                backgroundColor: loading ? '#ccc' : '#c82333',
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
              disabled={loading}
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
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

      <div style={{ width: '100vw', position: 'relative', left: 0, margin: 0, padding: 0 }}>
        <div style={{ width: '100%' }}>
          <Footer />
        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    minHeight: '60vh',
    background: '#ffffff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  card: {
    background: '#fff',
    padding: '40px 32px',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    fontFamily: 'Segoe UI, sans-serif',
  },
  title: {
    fontSize: '26px',
    marginBottom: '12px',
    textAlign: 'center',
    color: '#222',
  },
  subtitle: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '24px',
    textAlign: 'center',
    lineHeight: '1.5',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  input: {
    padding: '12px',
    fontSize: '15px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    outline: 'none',
    transition: 'border 0.2s, box-shadow 0.2s',
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '6px',
    color: '#fff',
    transition: 'background-color 0.3s ease',
  },
  error: {
    color: 'red',
    marginTop: '12px',
    fontSize: '14px',
    textAlign: 'center',
  },
  loginLink: {
    marginTop: '20px',
    fontSize: '15px',
    textAlign: 'center',
    color: '#555',
  },
  link: {
    color: '#c82333',
    cursor: 'pointer',
    textDecoration: 'underline',
    fontWeight: 600,
  },
};

export default ResetPassword;
