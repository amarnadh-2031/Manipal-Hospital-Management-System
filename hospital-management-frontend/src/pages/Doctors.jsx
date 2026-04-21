import React, { useState } from 'react';
import DoctorCard from '../components/DoctorCard';
import doctors from '../data/doctors';
import './Doctors.css';

function Doctors() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const depts = ['all', ...new Set(doctors.map((d) => d.department))];

  const filteredDoctors = doctors.filter((doc) => {
    const dep = doc.department || doc.specialization || '';
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      dep.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || dep === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="doctors-page">
      <div className="doctors-hero">
        <h1>Our Doctors</h1>
        <p>Expert medical professionals dedicated to your health</p>
      </div>

      <div className="doctors-content">
        <div className="doctors-filters">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by name or specialty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            {depts.map((d) => (
              <button
                key={d}
                className={`filter-btn ${filter === d ? 'active' : ''}`}
                onClick={() => setFilter(d)}
              >
                {d === 'all' ? 'All' : d}
              </button>
            ))}
          </div>
        </div>

        <div className="doctors-grid">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="no-results">
            <p>No doctors found. Try adjusting your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Doctors;
