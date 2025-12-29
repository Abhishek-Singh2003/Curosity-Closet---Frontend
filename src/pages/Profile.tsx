import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config/api';

interface ProfileData {
  id?: number;
  userId?: number;
  name: string;
  gender: string;
  mobileno: string;
  address: string;
  pincode: string;
}

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();
  const [profileData, setProfileData] = useState<ProfileData>({
    name: '',
    gender: '',
    mobileno: '',
    address: '',
    pincode: ''
  });
  const [profileId, setProfileId] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    const userId = localStorage.getItem('userId');
    if (userId) {
      fetchProfileByUserId(Number(userId));
    }
  }, [isLoggedIn, navigate]);

  const fetchProfileByUserId = async (userId: number) => {
    try {
  const response = await fetch(`${API_URL}/api/profile/user/${userId}`);
      const data = await response.json();
      
      if (data.success && data.profile) {
        setProfileId(data.profile.id);
        setProfileData({
          userId: data.profile.userId,
          name: data.profile.name || '',
          gender: data.profile.gender || '',
          mobileno: data.profile.mobileno || '',
          address: data.profile.address || '',
          pincode: data.profile.pincode || ''
        });
      }
    } catch (err) {
      console.error('Failed to fetch profile');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const userId = localStorage.getItem('userId');
    if (!userId) {
      setMessage('User ID not found. Please login again.');
      return;
    }

    const profileToSave = {
      ...profileData,
      userId: Number(userId)
    };

    try {
    const url = profileId 
      ? `${API_URL}/api/profile/${profileId}`
      : `${API_URL}/api/profile/save`;
      
      const method = profileId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileToSave)
      });

      const data = await response.json();

      if (data.success) {
        setMessage('Profile saved successfully!');
        if (data.profile.id) {
          setProfileId(data.profile.id);
        }
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(data.message || 'Failed to save profile');
      }
    } catch (err) {
      setMessage('Failed to save profile. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userId');
    logout();
    navigate('/login');
  };

  const getInitials = () => {
    return profileData.name ? profileData.name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <button onClick={handleLogout} className="logout-btn-profile">Logout</button>
      </div>

      <div className="profile-content">
        <div className="profile-photo-section">
          <div className="profile-photo-circle" style={{ backgroundColor: '#009688' }}>
            {getInitials()}
          </div>
        </div>

        <form onSubmit={handleSave} className="profile-form">
          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Gender *</label>
              <select
                name="gender"
                value={profileData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number *</label>
              <input
                type="tel"
                name="mobileno"
                placeholder='0000000000'
                value={profileData.mobileno}
                onChange={handleChange}
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Address *</label>
            <textarea
              name="address"
              value={profileData.address}
              onChange={handleChange}
              rows={3}
              required
            />
          </div>

          <div className="form-group">
            <label>Pin Code *</label>
            <input
              type="text"
              name="pincode"
              placeholder='000000'
              value={profileData.pincode}
              onChange={handleChange}
              pattern="[0-9]{6}"
              required
            />
          </div>

          <button type="submit" className="save-profile-btn">Save Profile</button>
          
          {message && (
            <div style={{
              marginTop: '1rem',
              padding: '10px',
              borderRadius: '5px',
              textAlign: 'center',
              backgroundColor: message.includes('success') ? '#4caf50' : '#f44336',
              color: 'white'
            }}>
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Profile;
