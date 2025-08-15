import React from "react";

const ProfileForm = ({
  profile,
  profileImage,
  radius,
  circumference,
  offset,
  progress,
  editMode,
  handleImageChange,
  handleChange,
  handleSubmit
}) => {
  return (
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
          <div className="percent-text-below">
            {progress === 100 ? 'My Profile 100%' : `${progress}% Complete`}
          </div>
        </div>
        {progress === 90 && !profileImage && (
          <div className="warning-text" style={{ color: 'orange', marginTop: '10px' }}>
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
  );
};

export default ProfileForm;
