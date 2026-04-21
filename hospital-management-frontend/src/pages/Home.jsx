import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Home.css';

const specialities = [
  { name: 'Cardiology', emoji: '❤️' },
  { name: 'Neurology', emoji: '🧠' },
  { name: 'Oncology', emoji: '🧬' },
  { name: 'Orthopedics', emoji: '🦴' },
  { name: 'Gastroenterology', emoji: '🫀' },
  { name: 'Pulmonology', emoji: '🫁' },
  { name: 'ENT', emoji: '👂' },
  { name: 'General Medicine', emoji: '🏥' },
];

function Home() {
  const { user } = useApp();
  const appointmentTo = user ? '/appointment' : '/login';
  const appointmentState = user ? {} : { from: '/appointment' };
  const symptomTo = user ? '/symptom-checker' : '/login';
  const symptomState = user ? {} : { from: '/symptom-checker' };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Manipal Super Speciality Hospital Vijayawada</h1>
          <p className="hero-subtitle">
            Leading multi-speciality hospital providing advanced healthcare services in Vijayawada.
          </p>
          <p className="hero-desc">
            Soumya Nagar, Tadepalli, Vijayawada, Andhra Pradesh
          </p>
          <div className="hero-actions">
            <Link to={appointmentTo} state={appointmentState} className="btn btn-primary btn-lg">Book Appointment</Link>
            <Link to="/doctors" className="btn btn-outline btn-lg">Our Doctors</Link>
            <Link to="/departments" className="btn btn-outline btn-lg">Departments</Link>
            <Link to={symptomTo} state={symptomState} className="btn btn-outline btn-lg">Symptom Checker</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <span className="hero-stat">24/7</span>
            <span>Emergency Care</span>
          </div>
          <div className="hero-card">
            <span className="hero-stat">50+</span>
            <span>Specialists</span>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="section-container">
          <h2>About Us</h2>
          <p className="about-text">
            Manipal Super Speciality Hospital Vijayawada is a multi-speciality hospital with 
            advanced medical technology and experienced doctors providing world-class healthcare services. 
            We are committed to delivering exceptional patient care with compassion and clinical excellence.
          </p>
        </div>
      </section>

      <section className="services-section">
        <div className="section-container">
          <h2>Our Specialities</h2>
          <div className="specialities-grid">
            {specialities.map((spec) => (
              <div key={spec.name} className="specialty-card">
                <span className="specialty-icon">{spec.emoji}</span>
                <span>{spec.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="section-container cta-content">
          <h2>Ready to Schedule Your Visit?</h2>
          <p>Book your appointment online in just a few clicks.</p>
          <Link to={appointmentTo} state={appointmentState} className="btn btn-primary btn-lg">
            Book Appointment Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
