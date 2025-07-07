import React, { useEffect, useState } from 'react';
import '../Profile.css';
import Footer from '../Footer';

const Profile = () => {
  const [profile, setProfile] = useState({
    id: '',
    fullname: '',
    email: '',
    contact_number: '',
    address: '',
    state: '',
    city: '',
    pincode: '',
  });

  const [profileImage, setProfileImage] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const savedImage = localStorage.getItem('profileImage');
    if (user) {
      setProfile(user);
      if (savedImage) setProfileImage(savedImage);
    } else {
      window.location.href = '/login';
    }
  }, []);

  useEffect(() => {
    calculateProgress();
  }, [profile, profileImage]);

  const calculateProgress = () => {
    const filledFields = Object.entries(profile)
      .filter(([key]) => key !== 'id')
      .filter(([, value]) => value && value.toString().trim() !== '').length;

    const totalFields = Object.keys(profile).length - 1;
    let percent = Math.round((filledFields / totalFields) * 100);

    if (percent === 100 && !profileImage) {
      percent = 90;
    }

    setProgress(percent);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/${profile.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      });

      const result = await res.json();
      if (res.ok) {
        alert('Profile updated successfully!');
        localStorage.setItem('user', JSON.stringify(result.user));
        setEditMode(false);
      } else {
        alert(result.message || 'Update failed');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Image = reader.result;
        setProfileImage(base64Image);
        localStorage.setItem('profileImage', base64Image);
      };
      reader.readAsDataURL(file);
    }
  };

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <>
      <div className="profile-page-wrapper">
        <aside className="sidebar" style={{ textAlign: 'left' }}>
          <nav>
            <ul>
              <li>My Profile</li>
            </ul>
          </nav>
        </aside>

        <main className="main-content">
          <section className="profile-card">
            <h2 style={{ fontSize: '25px', fontWeight: 'bold' }}>
              Welcome, {profile.fullname || 'User'}
            </h2>
            <small>{new Date().toLocaleString()}</small>

            <input
              type="file"
              id="profileImageInput"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleImageChange}
            />

            <label htmlFor="profileImageInput" className="image-progress-container">
              <svg width="100" height="100">
                <circle className="circle-bg" cx="50" cy="50" r={radius} />
                <circle
                  className="circle-progress"
                  cx="50"
                  cy="50"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                />
              </svg>
              <img
                src={profileImage || '/img/stabilizer image/profile1.jpg'}
                alt="User"
                className="profile-img"
              />
              <div className="percent-text-below">
                {progress === 100 ? 'My Profile 100%' : `${progress}% Complete`}
              </div>
            </label>

            {progress === 90 && !profileImage && (
              <div className="warning-text" style={{ color: 'orange', marginTop: '10px' }}>
                Upload profile picture to complete your profile
              </div>
            )}

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="row" style={{ textAlign: 'left' }}>
                {[
                  { label: 'Customer Name', name: 'fullname' },
                  { label: 'Email', name: 'email' },
                  { label: 'Mobile Number', name: 'contact_number' },
                  { label: 'Shipping Address', name: 'address' },
                  { label: 'State', name: 'state' },
                  { label: 'City', name: 'city' },
                  { label: 'Pin Code', name: 'pincode' },
                ].map(({ label, name }) => (
                  <div className="col-md-6" key={name}>
                    <label htmlFor={name}>{label}</label>
                    <input
                      className="form-control"
                      type="text"
                      id={name}
                      name={name}
                      value={profile[name]}
                      onChange={handleChange}
                      placeholder={`Enter ${label.toLowerCase()}`}
                      disabled={!editMode}
                    />
                  </div>
                ))}
              </div>

              <div className="button-group">
                <button
                  type="button"
                  className="btn-red"
                  onClick={() => setEditMode((prev) => !prev)}
                >
                  {editMode ? 'Cancel' : 'Edit'}
                </button>
                <button type="submit" className="btn-red" disabled={!editMode}>
                  Submit
                </button>
              </div>
            </form>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
