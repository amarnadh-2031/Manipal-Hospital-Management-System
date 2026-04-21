import React from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from './Sidebar';
import './DashboardLayout.css';

function DashboardLayout({ children }) {
  const { user } = useApp();

  return (
    <div className="dashboard-layout">
      <Sidebar user={user} />
      <div className="dashboard-content">
        {children}
      </div>
    </div>
  );
}

export default DashboardLayout;
