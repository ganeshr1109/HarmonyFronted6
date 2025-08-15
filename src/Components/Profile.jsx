import React, { useEffect, useState } from 'react';
import '../Profile.css';
import Footer from '../Footer';
import { FaPencilAlt } from "react-icons/fa";

// Import your existing components
import MyAddresses from './MyAddresses';
import MyOrders from './MyOrders';

const Profile = () => {
  const API_BASE = import.meta.env.VITE_API_URL;

  const [profile, setProfile] = useState({
    id: '',
    fullname: '',
    email: '',
    contact_number: '',
    address: '',
    state: '',
    city: '',
    pincode: '',
    profile_image: ''
  });

  const [profileImage, setProfileImage] = useState('');
  const [editMode, setEditMode] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState('My Profile');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setProfile(user);
      const imageUrl = user.profile_image?.includes('/uploads/')
        ? `${API_BASE}${user.profile_image}`
        : '/img/stabilizer image/profile1.jpg';
      setProfileImage(imageUrl);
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
    if (percent === 100 && !profileImage) percent = 90;
    setProgress(percent);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/api/users/${profile.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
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

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);
    formData.append('userId', profile.id);

    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`${API_BASE}/api/users/upload-image`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        const relativePath = data.profileImage;
        const fullImageUrl = `${API_BASE}${relativePath}`;

        setProfileImage(fullImageUrl);

        const updatedUser = { ...profile, profile_image: relativePath };
        setProfile(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));

        alert('Image uploaded successfully!');
      } else {
        alert(data.message || 'Upload failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error uploading image');
    }
  };

  return (
    <>
      <div className="profile-page-wrapper">
        <aside className="sidebar">
          <nav>
            <ul>
              {['My Profile', 'My Addresses', 'My Orders'].map((tab) => (
                <li
                  key={tab}
                  className={activeTab === tab ? 'active' : ''}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="main-content">
          {activeTab === 'My Profile' && (
            <section className="profile-card">
              <h2>Welcome, {profile.fullname || 'User'}</h2>

              <input
                type="file"
                id="profileImageInput"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleImageChange}
              />
              <hr />

              <div className="progress-section">
                <div
                  className="image-progress-container"
                  onClick={() => document.getElementById('profileImageInput').click()}
                >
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

                  {/* Edit icon */}
                  <div className="edit-icon">
                    <FaPencilAlt />
                  </div>

                  <div className="percent-text-below">
                    {progress === 100 ? 'My Profile 100%' : `${progress}% Complete`}
                  </div>
                </div>

                {progress === 90 && !profileImage && (
                  <div
                    className="warning-text"
                    style={{ color: 'orange', marginTop: '10px' }}
                  >
                    Upload profile picture to complete your profile
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="profile-form">
                <div className="row">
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
                        disabled={name === 'contact_number' || !editMode}
                      />
                    </div>
                  ))}
                </div>

                <div className="button-group">
                  <button type="submit" className="btn-red" disabled={!editMode}>
                    Submit
                  </button>
                </div>
              </form>
            </section>
          )}

          {activeTab === 'My Addresses' && <MyAddresses />}
          {activeTab === 'My Orders' && <MyOrders />}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
