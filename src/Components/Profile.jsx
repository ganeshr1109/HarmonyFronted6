import React, { useEffect, useState } from 'react';
import '../Profile.css';
import Footer from '../Footer';
import Swal from 'sweetalert2'; // ✅ SweetAlert2 import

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
  const [editMode, setEditMode] = useState(true);
  const [loginDate, setLoginDate] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setProfile(user);

      const today = new Date();
      const formattedDate = today.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
      setLoginDate(formattedDate);
    } else {
      window.location.href = '/login';
    }
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/${profile.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      const result = await res.json();
      if (res.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Profile updated successfully.',
          confirmButtonColor: '#d32f2f',
        });
        localStorage.setItem('user', JSON.stringify(result.user));
        setEditMode(false);
      } 
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Something went wrong.',
      });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const wrapperStyle = {
    width: '100vw',
    position: 'relative',
    left: 0,
    margin: 0,
    padding: 0,
  };

  const sectionStyle = {
    width: '100%',
  };

  return (
    <>
      <div className="profile-wrapper">
        <div className="profile-container">
          <div className="profile-sidebar">
            <div className="profile-pic-container">
              <img
                src={profileImage || '/img/stabilizer image/profile1.jpg'}
                alt="Profile"
                className="profile-image"
                onClick={() => document.getElementById('profileImageInput').click()}
              />
              <input
                type="file"
                id="profileImageInput"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleImageChange}
              />
              <button
                className="upload-btn"
                onClick={() => document.getElementById('profileImageInput').click()}
              >
                Upload Photo
              </button>
              <p className="upload-note">
                Max upload size is <strong>1 MB</strong>
              </p>
              <p className="member-since">
                Member Since: <strong>{loginDate}</strong>
              </p>
            </div>
          </div>

          <div className="vertical-divider"></div>

          <div className="profile-form-section">
         <h1 style={{ fontSize: '32px', fontWeight: 'bold', textAlign:'left'}}>
  Welcome, {profile.fullname || 'User'}
</h1>


            <form onSubmit={handleSubmit} className="profile-form">
              <div className="profile-row">
                {[
                  { label: 'Full Name', name: 'fullname' },
                  { label: 'Email Address', name: 'email' },
                  { label: 'Mobile Number', name: 'contact_number' },
                  { label: 'Shipping Address', name: 'address' },
                  { label: 'State', name: 'state' },
                  { label: 'City', name: 'city' },
                  { label: 'Pin Code', name: 'pincode' },
                ].map(({ label, name }) => (
                  <div
                    className={`profile-field ${
                      name === 'fullname' || name === 'email' ? 'narrow-field' : ''
                    }`}
                    key={name}
                  >
                    <label htmlFor={name}>{label}</label>
                    <input
                      type="text"
                      id={name}
                      name={name}
                      value={profile[name]}
                      onChange={handleChange}
                      disabled={!editMode}
                    />
                  </div>
                ))}
              </div>
              <div className="profile-submit">
                <button type="submit" className="update-btn" disabled={!editMode}>
                  Update Info
                </button>
              </div>
            </form>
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

export default Profile;
