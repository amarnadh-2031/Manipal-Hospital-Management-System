import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './DoctorCard.css';

function DoctorCard({ doctor }) {
  const { user } = useApp();
  const bookHref = user ? '/appointment' : '/login';
  const bookState = user ? { doctorId: doctor.id } : { from: '/appointment', doctorId: doctor.id };

  return (
    <div className="doctor-card">
      <div className="doctor-card-image">
        <div className="doctor-avatar">{doctor.name.split(' ')[1]?.charAt(0) || 'D'}</div>
        <span className="doctor-specialty-badge">{doctor.department || doctor.specialization}</span>
      </div>
      <div className="doctor-card-content">
        <h3>{doctor.name}</h3>
        <p className="doctor-specialization">{doctor.department || doctor.specialization}</p>
        <div className="doctor-meta">
          <span className="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            {doctor.experience}
          </span>
          <span className="meta-item fee">{doctor.fee}</span>
        </div>
        <Link to={bookHref} state={bookState} className="btn btn-primary btn-block">
          {user ? 'Book Appointment' : 'Login to Book'}
        </Link>
      </div>
    </div>
  );
}

export default DoctorCard;
