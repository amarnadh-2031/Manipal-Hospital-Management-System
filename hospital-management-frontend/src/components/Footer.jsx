import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="footer-logo">🏥</span>
            <h3>Manipal Super Speciality Hospital</h3>
            <p>Vijayawada, Andhra Pradesh</p>
            <p className="footer-address">
              Soumya Nagar, Tadepalli,<br />
              Vijayawada, Andhra Pradesh
            </p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/departments">Departments</Link>
            <Link to="/doctors">Doctors</Link>
            <Link to="/appointment">Book Appointment</Link>
            <Link to="/symptom-checker">Symptom Checker</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-links">
            <h4>Departments</h4>
            <span>❤️ Cardiology</span>
            <span>🧠 Neurology</span>
            <span>🧬 Oncology</span>
            <span>🦴 Orthopedics</span>
            <span>🫁 Pulmonology</span>
            <span>👂 ENT</span>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>📞 +91 86 1234 5678</p>
            <p>✉️ info@manipalhospitals.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Manipal Super Speciality Hospital Vijayawada. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
