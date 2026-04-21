import React from 'react';
import { Link } from 'react-router-dom';
import departments from '../data/departments';
import doctors from '../data/doctors';
import './Departments.css';

const deptEmojis = {
  Cardiology: '❤️',
  Neurology: '🧠',
  Neurosurgery: '🧠',
  Orthopedics: '🦴',
  ENT: '👂',
  Pulmonology: '🫁',
  "Medical Oncology": '🧬',
  "General Medicine": '🏥',
  Endocrinology: '🩺',
  "Emergency Medicine": '🚑',
  Anaesthesiology: '💉',
  Gynecology: '👩‍⚕️',
  "General Surgery": '🔪',
  "Cardiothoracic Surgery": '❤️',
};

function Departments() {
  const getDoctorsForDept = (deptName) => {
    return doctors.filter(
      (d) => (d.department || d.specialization || '').toLowerCase() === deptName.toLowerCase()
    );
  };

  return (
    <div className="departments-page">
      <div className="departments-hero">
        <h1>Hospital Departments</h1>
        <p>Expert care across all specialties</p>
      </div>

      <div className="departments-grid">
        {departments.map((dept) => {
          const deptDoctors = getDoctorsForDept(dept);
          return (
            <div key={dept} className="department-card">
              <div className="department-icon">{deptEmojis[dept] || '🏥'}</div>
              <h3>{dept}</h3>
              <p className="department-doctors">{deptDoctors.length} Doctor{deptDoctors.length !== 1 ? 's' : ''}</p>
              <Link to="/doctors" className="btn btn-primary btn-sm">
                View Doctors
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Departments;
