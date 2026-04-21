import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import doctors from '../data/doctors';
import './Dashboard.css';

function Dashboard() {
  const { user, appointments, cancelAppointmentByPatient } = useApp();
  const [historyTab, setHistoryTab] = useState('upcoming');

  const myAppointments = appointments.filter((a) => !user?.email || a.patientEmail === user.email || !a.patientEmail);
  const pending = myAppointments.filter((a) => a.status === 'Pending' || a.status === 'Approved');
  const upcoming = pending
    .filter((a) => new Date(a.date) >= new Date(new Date().toISOString().split('T')[0]))
    .slice(0, 5);
  const completed = myAppointments.filter((a) => a.status === 'Completed');
  const cancelled = myAppointments.filter((a) => a.status === 'Cancelled' || a.status === 'Rejected');

  const statCards = [
    { label: 'Total Doctors', value: doctors.length, icon: '👨‍⚕️', color: 'primary' },
    { label: 'My Appointments', value: myAppointments.length, icon: '📅', color: 'accent' },
    { label: 'Upcoming', value: upcoming.length, icon: '🔔', color: 'warning' },
  ];

  const renderAppointments = (list) => (
    <ul className="appointment-list">
      {list.map((apt) => (
        <li key={apt.id} className="appointment-item">
          <div>
            <strong>{apt.doctorName}</strong>
            <span className="apt-meta">{apt.date} at {apt.time}</span>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span className={`badge badge-${apt.status?.toLowerCase()}`}>{apt.status}</span>
            {['Pending', 'Approved'].includes(apt.status) && (
              <button className="btn btn-outline btn-sm" onClick={() => cancelAppointmentByPatient(apt.id)}>
                Cancel
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="dashboard-inner">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.name?.split(' ')[0] || 'Patient'}!</h1>
        <p>Here's an overview of your health dashboard</p>
      </div>

      <div className="stat-cards">
        {statCards.map((stat) => (
          <div key={stat.label} className={`stat-card stat-${stat.color}`}>
            <span className="stat-icon">{stat.icon}</span>
            <div>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Upcoming Appointments</h3>
          {upcoming.length === 0 ? (
            <div className="empty-state">
              <p>No upcoming appointments</p>
              <Link to="/appointment" className="btn btn-primary">Book Now</Link>
            </div>
          ) : (
            renderAppointments(upcoming)
          )}
        </div>

        <div className="dashboard-card">
          <h3>Quick Actions</h3>
          <div className="quick-actions">
            <Link to="/appointment" className="quick-action"><span>📅</span> Book Appointment</Link>
            <Link to="/doctors" className="quick-action"><span>👨‍⚕️</span> Our Doctors</Link>
            <Link to="/symptom-checker" className="quick-action"><span>🤖</span> Symptom Checker</Link>
            <Link to="/departments" className="quick-action"><span>🏥</span> Departments</Link>
            <Link to="/billing" className="quick-action"><span>💳</span> Billing</Link>
            <Link to="/profile" className="quick-action"><span>👤</span> Profile</Link>
          </div>
        </div>
      </div>

      <div className="dashboard-card appointment-history-card">
        <h3>📋 Appointment History</h3>
        <div className="history-tabs">
          <button className={historyTab === 'upcoming' ? 'active' : ''} onClick={() => setHistoryTab('upcoming')}>Upcoming</button>
          <button className={historyTab === 'completed' ? 'active' : ''} onClick={() => setHistoryTab('completed')}>Completed</button>
          <button className={historyTab === 'cancelled' ? 'active' : ''} onClick={() => setHistoryTab('cancelled')}>Cancelled</button>
        </div>
        <div className="history-content">
          {historyTab === 'upcoming' && (upcoming.length > 0 ? renderAppointments(upcoming) : <p className="empty-text">No upcoming appointments</p>)}
          {historyTab === 'completed' && (completed.length > 0 ? renderAppointments(completed) : <p className="empty-text">No completed appointments</p>)}
          {historyTab === 'cancelled' && (cancelled.length > 0 ? renderAppointments(cancelled) : <p className="empty-text">No cancelled appointments</p>)}
        </div>
      </div>

      <div className="dashboard-card notifications-card">
        <h3>Notifications</h3>
        {myAppointments.length > 0 ? (
          <ul className="notification-list">
            <li className="notification success">
              Your appointment with {myAppointments[0]?.doctorName} – Status: {myAppointments[0]?.status}
            </li>
            {myAppointments.length > 1 && (
              <li className="notification info">You have {myAppointments.length} total appointment(s).</li>
            )}
          </ul>
        ) : (
          <p className="no-notifications">No new notifications</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
