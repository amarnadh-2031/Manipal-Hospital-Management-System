import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import doctors from '../data/doctors';
import slots from '../data/slots';
import Calendar from '../components/Calendar';
import './Appointment.css';

function Appointment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, addAppointment } = useApp();

  const preselectedDoctorId = location.state?.doctorId;

  const [form, setForm] = useState({
    patientName: user?.name || '',
    doctorId: preselectedDoctorId || '',
    date: '',
    time: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedDoctor = doctors.find((d) => d.id === Number(form.doctorId));
  const minDate = new Date().toISOString().split('T')[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateSelect = (date) => setForm((prev) => ({ ...prev, date }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.patientName || !form.doctorId || !form.date || !form.time) return;

    const doctor = doctors.find((d) => d.id === Number(form.doctorId));
    addAppointment({
      patientName: form.patientName,
      patientEmail: user?.email || '',
      doctorName: doctor?.name,
      doctorId: form.doctorId,
      date: form.date,
      time: form.time,
      fee: doctor?.fee,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="appointment-page">
        <div className="appointment-success">
          <div className="success-icon">✓</div>
          <h2>Appointment Booked!</h2>
          <p>Status: <strong>Pending</strong> – awaiting approval</p>
          <div className="success-details">
            <p><strong>Patient:</strong> {form.patientName}</p>
            <p><strong>Doctor:</strong> {selectedDoctor?.name}</p>
            <p><strong>Date:</strong> {form.date}</p>
            <p><strong>Time:</strong> {form.time}</p>
            <p><strong>Fee:</strong> {selectedDoctor?.fee}</p>
          </div>
          <div className="success-actions">
            <button onClick={() => navigate('/dashboard')} className="btn btn-primary">Go to Dashboard</button>
            <button onClick={() => { setSubmitted(false); setForm({ patientName: form.patientName, doctorId: '', date: '', time: '' }); }} className="btn btn-outline">Book Another</button>
          </div>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'patient') {
    return (
      <div className="appointment-page">
        <div className="appointment-container">
          <div className="appointment-header">
            <h1>Book Appointment</h1>
            <p>Only patients can book appointments.</p>
          </div>
          <button className="btn btn-primary btn-block" onClick={() => navigate('/login', { state: { from: '/appointment', doctorId: preselectedDoctorId } })}>
            Login as Patient
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="appointment-page">
      <div className="appointment-container">
        <div className="appointment-header">
          <h1>Book Appointment</h1>
          <p>Select date visually and schedule your visit</p>
        </div>

        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="form-row">
            <div className="form-group">
              <label>Patient Name *</label>
              <input type="text" name="patientName" value={form.patientName} onChange={handleChange} placeholder="Full name" required />
            </div>
            <div className="form-group">
              <label>Select Doctor *</label>
              <select name="doctorId" value={form.doctorId} onChange={handleChange} required>
                <option value="">Choose a doctor</option>
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>{doc.name} - {doc.department || doc.specialization} ({doc.fee})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="appointment-calendar-section">
            <label>Select Date *</label>
            <Calendar value={form.date} onChange={handleDateSelect} minDate={minDate} />
            <p className="calendar-hint">Click on a date to select</p>
          </div>

          <div className="form-group">
            <label>Time Slot *</label>
            <select name="time" value={form.time} onChange={handleChange} required>
              <option value="">Select time</option>
              {slots.map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>

          {selectedDoctor && (
            <div className="selected-doctor-info">
              <h4>Selected Doctor</h4>
              <p>{selectedDoctor.name} | {selectedDoctor.department || selectedDoctor.specialization} | {selectedDoctor.fee}</p>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg btn-block">Confirm Appointment</button>
        </form>
      </div>
    </div>
  );
}

export default Appointment;
