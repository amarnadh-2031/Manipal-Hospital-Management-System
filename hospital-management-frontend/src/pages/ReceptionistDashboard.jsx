import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import './ReceptionistDashboard.css';

function ReceptionistDashboard() {
  const { appointments, updateAppointmentStatus } = useApp();

  const grouped = useMemo(() => {
    const pending = appointments.filter((a) => a.status === 'Pending');
    const approved = appointments.filter((a) => a.status === 'Approved');
    const cancelled = appointments.filter((a) => a.status === 'Cancelled' || a.status === 'Rejected');
    return { pending, approved, cancelled };
  }, [appointments]);

  const RowActions = ({ id, status }) => {
    return (
      <div className="rx-actions">
        <button
          className="rx-btn approve"
          onClick={() => updateAppointmentStatus(id, 'Approved')}
          disabled={status === 'Approved' || status === 'Completed'}
        >
          ✅ Approve
        </button>
        <button
          className="rx-btn reject"
          onClick={() => updateAppointmentStatus(id, 'Rejected')}
          disabled={status === 'Rejected' || status === 'Cancelled' || status === 'Completed'}
        >
          ❌ Reject
        </button>
        <button
          className="rx-btn cancel"
          onClick={() => updateAppointmentStatus(id, 'Cancelled')}
          disabled={status === 'Cancelled' || status === 'Rejected' || status === 'Completed'}
        >
          🚫 Cancel
        </button>
        <button
          className="rx-btn pending"
          onClick={() => updateAppointmentStatus(id, 'Pending')}
          disabled={status === 'Pending'}
        >
          ⏳ Pending
        </button>
      </div>
    );
  };

  const Table = ({ title, list }) => (
    <div className="rx-card">
      <h3>{title}</h3>
      {list.length === 0 ? (
        <p className="rx-empty">No records</p>
      ) : (
        <div className="rx-table-wrap">
          <table className="rx-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {list.map((a) => (
                <tr key={a.id}>
                  <td>{a.patientName}</td>
                  <td>{a.doctorName}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td><span className={`rx-badge ${a.status.toLowerCase()}`}>{a.status}</span></td>
                  <td><RowActions id={a.id} status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <div className="rx-page">
      <div className="rx-header">
        <h1>🧑‍💼 Receptionist Dashboard</h1>
        <p>Manage appointment requests</p>
      </div>

      <div className="rx-stats">
        <div className="rx-stat"><span className="num">{grouped.pending.length}</span><span className="label">New / Pending</span></div>
        <div className="rx-stat"><span className="num">{grouped.approved.length}</span><span className="label">Approved</span></div>
        <div className="rx-stat"><span className="num">{grouped.cancelled.length}</span><span className="label">Cancelled / Rejected</span></div>
      </div>

      <Table title="New Requests / Pending" list={grouped.pending} />
      <Table title="Approved Appointments" list={grouped.approved} />
      <Table title="Cancelled / Rejected" list={grouped.cancelled} />
    </div>
  );
}

export default ReceptionistDashboard;

