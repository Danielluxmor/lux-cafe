
import { useState } from "react";
import "./Settings.css";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@luxcafe.com",
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setMessage("Profile updated successfully!");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    if (passwords.newPassword.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    setMessage("Password validation successful. Backend update is pending.");

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your admin account and preferences</p>
      </div>

      {message && (
        <div className="settings-message">
          {message}
          <button
            type="button"
            onClick={() => setMessage("")}
          >
            ×
          </button>
        </div>
      )}

      {/* Admin Profile */}
      <div className="settings-card">
        <h2>Admin Profile</h2>
        <p>Update your account information.</p>

        <form onSubmit={handleProfileSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            required
          />

          <button type="submit">Save Profile</button>
        </form>
      </div>

      {/* Change Password */}
      <div className="settings-card">
        <h2>Change Password</h2>
        <p>Update your account password.</p>

        <form onSubmit={handlePasswordSubmit}>
          <label>Current Password</label>
          <input
            type="password"
            name="currentPassword"
            value={passwords.currentPassword}
            onChange={handlePasswordChange}
            required
          />

          <label>New Password</label>
          <input
            type="password"
            name="newPassword"
            value={passwords.newPassword}
            onChange={handlePasswordChange}
            required
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={passwords.confirmPassword}
            onChange={handlePasswordChange}
            required
          />

          <button type="submit">Update Password</button>
        </form>
      </div>

    </div>
  );
}
