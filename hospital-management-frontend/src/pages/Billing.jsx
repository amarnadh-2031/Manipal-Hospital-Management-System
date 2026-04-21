import React from 'react';
import { useApp } from '../context/AppContext';
import './Billing.css';

function Billing() {
  const { appointments } = useApp();

  const totalAmount = appointments.reduce((sum, apt) => {
    const fee = parseInt(apt.fee?.replace('₹', '') || 0);
    return sum + fee;
  }, 0);

  return (
    <div className="billing-page">
      <div className="billing-container">
        <div className="billing-header">
          <h1>Billing</h1>
          <p>View your appointment charges</p>
        </div>

        <div className="billing-summary">
          <div className="summary-card">
            <span className="summary-label">Total Appointments</span>
            <span className="summary-value">{appointments.length}</span>
          </div>
          <div className="summary-card total">
            <span className="summary-label">Total Amount</span>
            <span className="summary-value">₹{totalAmount}</span>
          </div>
        </div>

        <div className="billing-list">
          <h3>Appointment Invoices</h3>
          {appointments.length === 0 ? (
            <p className="empty-text">No billing records yet.</p>
          ) : (
            <ul>
              {appointments.map((apt) => (
                <li key={apt.id} className="billing-item">
                  <div>
                    <strong>{apt.doctorName}</strong>
                    <span>{apt.date} • {apt.time}</span>
                  </div>
                  <span className="billing-fee">{apt.fee}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Billing;
