import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import './DoctorDashboard.css';

function DoctorDashboard() {
  const { user, appointments, updateAppointmentStatus } = useApp();

  const myApproved = useMemo(() => {
    if (!user?.doctorId && !user?.doctorName) return [];
    return appointments.filter((a) => {
      const matchesDoctor =
        (user.doctorId && String(a.doctorId) === String(user.doctorId)) ||
        (user.doctorName && a.doctorName === user.doctorName);
      return matchesDoctor && a.status === 'Approved';
    });
  }, [appointments, user]);

  const myToday = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return myApproved.filter((a) => a.date === today);
  }, [myApproved]);

  return (
    <div className="doc-page">
      <div className="doc-header">
        <h1>👨‍⚕️ Doctor Dashboard</h1>
        <p>Only approved appointments are shown here.</p>
      </div>

      <div className="doc-cards">
        <div className="doc-stat">
          <span className="num">{myToday.length}</span>
          <span className="label">Today Appointments</span>
        </div>
        <div className="doc-stat">
          <span className="num">{myApproved.length}</span>
          <span className="label">Total Approved</span>
        </div>
      </div>

      <div className="doc-card">
        <h3>Today Appointments</h3>
        {myToday.length === 0 ? (
          <p className="doc-empty">No approved appointments for today.</p>
        ) : (
          <ul className="doc-list">
            {myToday.map((a) => (
              <li key={a.id} className="doc-item">
                <div>
                  <strong>Patient: {a.patientName}</strong>
                  <span className="meta">Time: {a.time}</span>
                  <span className="meta">Status: {a.status}</span>
                </div>
                <button
                  className="doc-btn"
                  onClick={() => updateAppointmentStatus(a.id, 'Completed')}
                >
                  ✅ Mark Completed
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default DoctorDashboard;

