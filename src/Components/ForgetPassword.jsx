import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from '../Footer';

const ForgotPassword = () => {
  const navigate = useNavigate();

  // Step control: 1 = ask email/phone, 2 = ask OTP + new password
  const [step, setStep] = useState(1);

  // Inputs
  const [emailOrContact, setEmailOrContact] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UX
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [resetting, setResetting] = useState(false);

  // Optional: resend cooldown
  const [cooldown, setCooldown] = useState(0);
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  // Step 1: send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (!emailOrContact.trim()) {
      setError('Please enter your email or mobile number.');
      return;
    }
    try {
      setSending(true);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/users/forget-password`,
        { emailOrContact }
      );
      setMessage(res.data?.message || 'OTP sent to your email.');
      setStep(2);               // show OTP + password fields
      setCooldown(30);          // optional: 30s before allowing resend
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Try again.');
    } finally {
      setSending(false);
    }
  };

  // Optional: resend OTP
  const handleResend = async () => {
    if (cooldown > 0) return;
    setError('');
    setMessage('');
    try {
      setSending(true);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/users/forget-password`,
        { emailOrContact }
      );
      setMessage(res.data?.message || 'OTP re-sent to your email.');
      setCooldown(30);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not resend OTP.');
    } finally {
      setSending(false);
    }
  };

  // Step 2: verify OTP + reset password
  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!otp.trim()) {
      setError('Please enter the OTP sent to your email.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setResetting(true);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/users/reset-password`,
        { emailOrContact, otp, newPassword }
      );
      setMessage(res.data?.message || 'Password reset successful.');
      // redirect to login after a short pause
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed. Check OTP and try again.');
    } finally {
      setResetting(false);
    }
  };

  return (
    <>
      <style>{`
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
        .submit-btn:hover { background-color: #b11f2c; transform: scale(1.02); }
        input:focus { border-color: #c82333; box-shadow: 0 0 0 3px rgba(200,35,51,.15); }
        .linkish { color: #2162a1; cursor: pointer; text-decoration: underline; font-weight: 600; }
      `}</style>

      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Forgot Password</h2>

          {step === 1 && (
            <>
              <p style={styles.subtitle}>
                Enter the email or mobile number you use for your <strong>Harmony</strong> account. We’ll send you a one-time OTP.
              </p>

              <form onSubmit={handleSendOtp} style={styles.form}>
                <input
                  type="text"
                  placeholder="Enter mobile number or email"
                  value={emailOrContact}
                  onChange={(e) => setEmailOrContact(e.target.value)}
                  required
                  style={styles.input}
                />
                <button type="submit" className="submit-btn" disabled={sending}>
                  {sending ? 'Sending...' : 'Send OTP'}
                </button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <p style={styles.subtitle}>
                We’ve sent an OTP to your registered email for <strong>{emailOrContact}</strong>.
              </p>

              <form onSubmit={handleReset} style={styles.form}>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\s/g, ''))}
                  required
                  maxLength={6}
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                  style={styles.input}
                />

                <button type="submit" className="submit-btn" disabled={resetting}>
                  {resetting ? 'Resetting...' : 'Reset Password'}
                </button>
              </form>

              <div style={{ marginTop: 8, textAlign: 'center' }}>
                <button
                  onClick={handleResend}
                  disabled={sending || cooldown > 0}
                  className="submit-btn"
                  style={{ backgroundColor: '#666', marginTop: 6 }}
                >
                  {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
                </button>
              </div>

              <p style={{ ...styles.subtitle, marginTop: 10 }}>
                Entered the wrong email/number?{' '}
                <span className="linkish" onClick={() => setStep(1)}>Change</span>
              </p>
            </>
          )}

          {message && <p style={{ ...styles.feedback, color: 'green' }}>{message}</p>}
          {error && <p style={{ ...styles.feedback, color: 'red' }}>{error}</p>}

          <p style={styles.loginLink}>
            Back to{' '}
            <span onClick={() => navigate('/login')} className="linkish">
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
    minHeight: '87vh',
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
    maxWidth: '420px',
    minHeight: '420px',
    boxShadow: '0 12px 28px rgba(0,0,0,0.12)',
    fontFamily: 'Segoe UI, sans-serif',
  },
  title: { fontSize: '30px', fontWeight: 700, marginBottom: '10px', textAlign: 'center', color: '#222' },
  subtitle: { fontSize: '15.5px', color: '#555', marginBottom: '18px', textAlign: 'center', lineHeight: 1.6 },
  form: { display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '10px' },
  input: { padding: '13px', fontSize: '15.5px', borderRadius: '6px', border: '1px solid #ccc', outline: 'none' },
  feedback: { marginTop: '10px', textAlign: 'center', fontSize: '14px' },
  loginLink: { marginTop: '16px', fontSize: '15px', textAlign: 'center', color: '#555' },
};

export default ForgotPassword;
