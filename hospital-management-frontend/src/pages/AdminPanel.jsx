import React from 'react';
import { useApp } from '../context/AppContext';
import doctors from '../data/doctors';
import stats from '../data/stats';
import './AdminPanel.css';

function AdminPanel() {
  const {
    appointments,
    setAppointments,
    updateAppointmentStatus,
    getAppointmentsToday,
    getRevenue,
    APPOINTMENT_STATUSES,
  } = useApp();

  const analytics = [
    { label: 'Total Patients', value: stats.totalPatients, icon: '👥' },
    { label: 'Total Doctors', value: stats.totalDoctors, icon: '👨‍⚕️' },
    { label: 'Appointments Today', value: getAppointmentsToday(), icon: '📅' },
    { label: 'Revenue', value: `₹${getRevenue()}`, icon: '💰' },
    { label: 'Departments', value: stats.totalDepartments, icon: '🏥' },
    { label: 'Available Beds', value: stats.availableBeds, icon: '🛏️' },
    { label: 'Emergency Cases', value: stats.emergencyCases, icon: '🚑' },
  ];

  const handleDeleteAppointment = (id) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleStatusChange = (id, status) => {
    updateAppointmentStatus(id, status);
  };

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <h1>📊 Admin Analytics Dashboard</h1>
          <p>Manage appointments and view statistics</p>
        </div>

        <div className="admin-analytics">
          {analytics.map((stat) => (
            <div key={stat.label} className="admin-stat-card">
              <span className="admin-stat-icon">{stat.icon}</span>
              <div>
                <span className="admin-stat-value">{stat.value}</span>
                <span className="admin-stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="admin-card">
          <h3>All Appointments</h3>
          {appointments.length === 0 ? (
            <p className="empty-text">No appointments yet.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((apt) => (
                    <tr key={apt.id}>
                      <td>{apt.id}</td>
                      <td>{apt.patientName}</td>
                      <td>{apt.doctorName}</td>
                      <td>{apt.date}</td>
                      <td>{apt.time}</td>
                      <td>
                        <select
                          value={apt.status}
                          onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                          className={`status-select status-${apt.status?.toLowerCase()}`}
                        >
                          {APPOINTMENT_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button className="btn-delete" onClick={() => handleDeleteAppointment(apt.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
