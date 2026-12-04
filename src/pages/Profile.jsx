
import { useEffect, useState } from 'react';

function Profile() {
  // Load saved profile or use initial sample details
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem('ownerProfile');

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: 'Shreya',
          email: '',
          phone: '',
          address: ''
        };
  });

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value
    }));

    setMessage('');
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  localStorage.setItem('ownerProfile', JSON.stringify(profile));

  // Notify Navbar about the profile update
  window.dispatchEvent(new Event('profileUpdated'));

  setIsEditing(false);
  setMessage('Profile updated successfully!');
};

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your personal information.</p>
        </div>

        {!isEditing && (
          <button
            className="primary-button"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        )}
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {profile.name.charAt(0).toUpperCase() || 'P'}
        </div>

        <h2>{profile.name || 'Pet Owner'}</h2>
        <p>Pet Owner</p>

        {message && (
          <p className="success-message">{message}</p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="profile-form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!isEditing}
                rows="3"
                placeholder="Enter your address"
              />
            </div>
          </div>

          {isEditing && (
            <div className="profile-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  const saved = localStorage.getItem('ownerProfile');

                  setProfile(saved ? JSON.parse(saved) : {
                    name: 'Shreya',
                    email: '',
                    phone: '',
                    address: ''
                  });

                  setIsEditing(false);
                  setMessage('');
                }}
              >
                Cancel
              </button>

              <button type="submit" className="primary-button">
                Save Changes
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Profile;
