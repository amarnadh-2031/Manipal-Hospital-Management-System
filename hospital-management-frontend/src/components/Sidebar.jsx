import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const sidebarLinks = [
  { path: '/dashboard', icon: '📊', label: 'Patient Dashboard', roles: ['patient'] },
  { path: '/appointment', icon: '📅', label: 'Book Appointment', roles: ['patient'] },
  { path: '/doctor', icon: '👨‍⚕️', label: 'Doctor Dashboard', roles: ['doctor'] },
  { path: '/receptionist', icon: '🧑‍💼', label: 'Receptionist', roles: ['receptionist'] },
  { path: '/departments', icon: '🏥', label: 'Departments' },
  { path: '/doctors', icon: '👨‍⚕️', label: 'Our Doctors' },
  { path: '/symptom-checker', icon: '🤖', label: 'Symptom Checker', roles: ['patient'] },
  { path: '/profile', icon: '👤', label: 'Profile', roles: ['patient'] },
  { path: '/billing', icon: '💳', label: 'Billing', roles: ['patient'] },
  { path: '/contact', icon: '📞', label: 'Contact' },
  { path: '/admin', icon: '⚙️', label: 'Admin Panel', roles: ['admin'] },
];

function Sidebar({ user }) {
  const location = useLocation();

  const filteredLinks = sidebarLinks.filter((link) => {
    if (!link.roles) return true;
    return link.roles.includes(user?.role);
  });

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-logo">🏥</span>
        <h3>Manipal Hospital</h3>
      </div>
      <nav className="sidebar-nav">
        {filteredLinks.map(({ path, icon, label }) => (
          <Link
            key={path}
            to={path}
            className={`sidebar-link ${location.pathname === path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{icon}</span>
            <span className="sidebar-label">{label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
