import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const { user, appointments } = useApp();
  const [historyTab, setHistoryTab] = useState('all');

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-card">
          <p>Please log in to view your profile.</p>
          <Link to="/login" className="btn btn-primary">Login</Link>
        </div>
      </div>
    );
  }

  const filtered = {
    all: appointments,
    completed: appointments.filter((a) => a.status === 'Completed'),
    cancelled: appointments.filter((a) => a.status === 'Cancelled'),
    previous: appointments.filter((a) => ['Completed', 'Cancelled'].includes(a.status)),
  }[historyTab];

  const getBadgeClass = (status) => {
    const s = (status || '').toLowerCase();
    if (['pending', 'approved', 'completed', 'cancelled'].includes(s)) return `badge-${s}`;
    return 'badge-approved';
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">{user.name?.charAt(0)?.toUpperCase() || 'P'}</div>
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>

        <div className="profile-section">
          <h3>Account Info</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Name</span>
              <span className="info-value">{user.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{user.email}</span>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h3>📋 Appointment History</h3>
          <div className="profile-history-tabs">
            <button className={historyTab === 'all' ? 'active' : ''} onClick={() => setHistoryTab('all')}>All</button>
            <button className={historyTab === 'completed' ? 'active' : ''} onClick={() => setHistoryTab('completed')}>Completed</button>
            <button className={historyTab === 'cancelled' ? 'active' : ''} onClick={() => setHistoryTab('cancelled')}>Cancelled</button>
            <button className={historyTab === 'previous' ? 'active' : ''} onClick={() => setHistoryTab('previous')}>Previous</button>
          </div>
          {filtered.length === 0 ? (
            <p className="empty-text">No appointments. <Link to="/appointment">Book one</Link></p>
          ) : (
            <ul className="profile-appointments">
              {filtered.map((apt) => (
                <li key={apt.id}>
                  <div>
                    <strong>{apt.doctorName}</strong>
                    <span>{apt.date} at {apt.time}</span>
                  </div>
                  <span className={`badge ${getBadgeClass(apt.status)}`}>{apt.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
