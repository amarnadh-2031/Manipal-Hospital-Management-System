import React, { createContext, useContext, useState, useEffect } from 'react';

const APPOINTMENT_STATUSES = ['Pending', 'Approved', 'Rejected', 'Completed', 'Cancelled'];

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('hospital-dark-mode');
    return saved === 'true';
  });
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('hospital-appointments');
    const parsed = saved ? JSON.parse(saved) : [];
    // Ensure old appointments have status
    return parsed.map((a) => ({
      ...a,
      status: a.status || 'Pending',
      patientEmail: a.patientEmail || '',
      doctorId: a.doctorId || '',
    }));
  });

  useEffect(() => {
    const saved = localStorage.getItem('hospital-user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('hospital-appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('hospital-dark-mode', darkMode.toString());
    document.documentElement.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('hospital-user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hospital-user');
  };

  const addAppointment = (appointment) => {
    if (!user || user.role !== 'patient') {
      throw new Error('Only patients can book appointments');
    }
    const newAppt = {
      id: Date.now(),
      ...appointment,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [newAppt, ...prev]);
    return newAppt.id;
  };

  const updateAppointmentStatus = (id, status) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  const cancelAppointmentByPatient = (id) => {
    if (!user || user.role !== 'patient') return;
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        if (a.patientEmail && user.email && a.patientEmail !== user.email) return a;
        if (['Completed', 'Cancelled', 'Rejected'].includes(a.status)) return a;
        return { ...a, status: 'Cancelled' };
      })
    );
  };

  const getUniquePatients = () => {
    return [...new Set(appointments.map((a) => a.patientName))].length;
  };

  const getAppointmentsToday = () => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter((a) => a.date === today && a.status !== 'Cancelled').length;
  };

  const getRevenue = () => {
    return appointments
      .filter((a) => a.status === 'Completed' || a.status === 'Approved')
      .reduce((sum, a) => sum + parseInt(a.fee?.replace('₹', '') || 0, 10), 0);
  };

  const value = {
    user,
    login,
    logout,
    darkMode,
    setDarkMode,
    appointments,
    addAppointment,
    setAppointments,
    updateAppointmentStatus,
    cancelAppointmentByPatient,
    getUniquePatients,
    getAppointmentsToday,
    getRevenue,
    APPOINTMENT_STATUSES,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
