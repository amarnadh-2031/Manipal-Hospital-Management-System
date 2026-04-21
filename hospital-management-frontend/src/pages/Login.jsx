import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import doctors from '../data/doctors';
import './Login.css';

const ROLES = [
  {
    key: 'patient',
    icon: '👤',
    title: 'Patient',
    description: 'Book appointments and view health records.',
  },
  {
    key: 'doctor',
    icon: '🩺',
    title: 'Doctor',
    description: 'Manage appointments and patient care.',
  },
  {
    key: 'receptionist',
    icon: '🗂️',
    title: 'Receptionist',
    description: 'Manage appointment requests and scheduling.',
  },
  {
    key: 'admin',
    icon: '⚙️',
    title: 'Admin',
    description: 'Manage hospital system and doctors.',
  },
];

function Login() {
  const [role, setRole] = useState('patient');
  const [doctorId, setDoctorId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';
  const passState = location.state?.doctorId ? { doctorId: location.state.doctorId } : undefined;

  const doctorOptions = useMemo(() => doctors.map((d) => ({ id: d.id, name: d.name, dept: d.department })), []);

  const handleRoleSelect = (key) => {
    setRole(key);
    setDoctorId('');
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (role === 'doctor' && !doctorId) {
      setError('Please select a doctor');
      return;
    }

    const base = {
      name: email.split('@')[0],
      email,
      role,
    };

    const doctor = role === 'doctor' ? doctors.find((d) => d.id === Number(doctorId)) : null;

    login({
      ...base,
      isAdmin: role === 'admin',
      doctorId: doctor?.id,
      doctorName: doctor?.name,
      department: doctor?.department,
    });

    const fallback =
      role === 'patient' ? '/dashboard' :
      role === 'doctor' ? '/doctor' :
      role === 'receptionist' ? '/receptionist' :
      '/admin';

    navigate(from || fallback, { replace: true, state: passState });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to access your health dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}

          {/* Role Card Grid */}
          <div className="role-label">Select Your Role</div>
          <div className="role-grid">
            {ROLES.map((r) => (
              <button
                key={r.key}
                type="button"
                className={`role-card ${role === r.key ? 'role-card--active' : ''}`}
                onClick={() => handleRoleSelect(r.key)}
              >
                <span className="role-card__icon">{r.icon}</span>
                <span className="role-card__title">{r.title}</span>
                <span className="role-card__desc">{r.description}</span>
                {role === r.key && <span className="role-card__check">✓</span>}
              </button>
            ))}
          </div>

          {/* Doctor sub-selector */}
          {role === 'doctor' && (
            <div className="form-group">
              <label>Select Doctor</label>
              <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
                <option value="">Choose doctor</option>
                {doctorOptions.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} – {d.dept}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            Sign In
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
