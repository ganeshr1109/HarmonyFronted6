import React, { useEffect, useState } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState({
    id: '',
    fullname: '',
    email: '',
    contact_number: '',
    address: '',
    state: '',
    city: '',
    pincode: ''
  });

  const [editMode, setEditMode] = useState(false);
  const [originalProfile, setOriginalProfile] = useState({});

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setProfile(user);
      setOriginalProfile(user);
    } else {
      window.location.href = '/login'; // Redirect if not logged in
    }
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleEdit = () => setEditMode(true);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userId = profile.id;

      const response = await fetch(`http://localhost:4001/api/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(profile)
      });

      const result = await response.json();

      if (response.ok) {
        alert('Profile updated successfully!');
        setOriginalProfile(result.user);
        localStorage.setItem('user', JSON.stringify(result.user));
        setEditMode(false);
      } else {
        alert(result.message || 'Update failed');
      }
    } catch (error) {
      console.error('❌ Update error:', error);
      alert('Something went wrong');
    }
  };

  return (
    <div style={wrapperStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={titleStyle}>My Profile</h2>
        <div style={gridStyle}>
          {[
            { label: 'Full Name', name: 'fullname', type: 'text' },
            { label: 'Email', name: 'email', type: 'email' },
            { label: 'Contact Number', name: 'contact_number', type: 'text' },
            { label: 'Address', name: 'address', type: 'text' },
            { label: 'State', name: 'state', type: 'text' },
            { label: 'City', name: 'city', type: 'text' },
            { label: 'Pincode', name: 'pincode', type: 'text' }
          ].map((field) => (
            <div style={fieldStyle} key={field.name}>
              <label>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={profile[field.name]}
                onChange={handleChange}
                disabled={!editMode}
                placeholder={`Enter your ${field.label.toLowerCase()}`}
                style={inputStyle}
              />
            </div>
          ))}
        </div>

        <div style={buttonRowStyle}>
          <button type="button" onClick={handleLogout} style={logoutBtnStyle}>
            Logout
          </button>
          <button type="button" onClick={handleEdit} style={editBtnStyle}>
            Edit
          </button>
          <button type="submit" disabled={!editMode} style={submitBtnStyle}>
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

// 🔹 Styles
const wrapperStyle = {
  display: 'flex',
  justifyContent: 'center',
  padding: '50px',
  backgroundColor: '#f4f6f8',
  minHeight: '100vh'
};

const formStyle = {
  backgroundColor: '#fff',
  padding: '40px',
  borderRadius: '10px',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
  width: '100%',
  maxWidth: '800px'
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '30px',
  fontSize: '26px',
  color: '#333'
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '20px'
};

const fieldStyle = {
  display: 'flex',
  flexDirection: 'column'
};

const inputStyle = {
  padding: '10px',
  border: '1px solid #ccc',
  borderRadius: '6px',
  marginTop: '5px'
};

const buttonRowStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  marginTop: '30px',
  gap: '15px'
};

const editBtnStyle = {
  padding: '10px 25px',
  backgroundColor: '#007bff',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
};

const submitBtnStyle = {
  padding: '10px 25px',
  backgroundColor: '#28a745',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
};

const logoutBtnStyle = {
  padding: '10px 25px',
  backgroundColor: '#dc3545',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
};

export default Profile;
