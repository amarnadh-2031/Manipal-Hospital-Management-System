import React, { useState } from 'react';
import './Calendar.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function Calendar({ value, onChange, minDate }) {
  const [current, setCurrent] = useState(() => {
    const d = value ? new Date(value) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const year = current.getFullYear();
  const month = current.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const min = minDate || new Date().toISOString().split('T')[0];

  const handlePrev = () => setCurrent(new Date(year, month - 1, 1));
  const handleNext = () => setCurrent(new Date(year, month + 1, 1));

  const selectDate = (day) => {
    const d = new Date(year, month, day);
    const iso = d.toISOString().split('T')[0];
    const today = new Date().toISOString().split('T')[0];
    if (iso >= today) onChange(iso);
  };

  const isSelected = (day) => {
    if (!value) return false;
    const [vy, vm, vd] = value.split('-').map(Number);
    return vy === year && vm === month + 1 && vd === day;
  };

  const isDisabled = (day) => {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return min && iso < min;
  };

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button type="button" className="calendar-nav" onClick={handlePrev}>‹</button>
        <span className="calendar-title">{MONTHS[month]} {year}</span>
        <button type="button" className="calendar-nav" onClick={handleNext}>›</button>
      </div>
      <div className="calendar-days">
        {DAYS.map((d) => (
          <div key={d} className="calendar-day-name">{d}</div>
        ))}
        {days.map((d, i) => (
          <div key={i} className="calendar-day-wrap">
            {d ? (
              <button
                type="button"
                className={`calendar-day ${isSelected(d) ? 'selected' : ''} ${isDisabled(d) ? 'disabled' : ''}`}
                onClick={() => !isDisabled(d) && selectDate(d)}
                disabled={isDisabled(d)}
              >
                {d}
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calendar;
