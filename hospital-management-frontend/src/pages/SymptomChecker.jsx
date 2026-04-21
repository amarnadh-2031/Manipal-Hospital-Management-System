import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getDepartmentFromSymptoms } from '../data/symptomData';
import './SymptomChecker.css';

function SymptomChecker() {
  const [symptoms, setSymptoms] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;
    const suggested = getDepartmentFromSymptoms(symptoms);
    setResult(suggested);
  };

  const examples = ['chest pain', 'headache', 'cough', 'back pain', 'ear pain'];

  return (
    <div className="symptom-checker-page">
      <div className="symptom-checker-container">
        <div className="symptom-header">
          <h1>🤖 AI Symptom Checker</h1>
          <p>Enter your symptoms to get department suggestions</p>
        </div>

        <form onSubmit={handleSubmit} className="symptom-form">
          <div className="form-group">
            <label>Describe your symptoms</label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g., chest pain, headache, breathing difficulty..."
              rows="4"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg">
            Check Department
          </button>
        </form>

        <p className="symptom-examples">Examples: {examples.join(', ')}</p>

        {result && (
          <div className="symptom-result">
            <h3>Suggested Department{result.length > 1 ? 's' : ''}</h3>
            <div className="result-cards">
              {result.map((r, i) => (
                <div key={i} className="result-card">
                  <span className="result-emoji">{r.emoji}</span>
                  <span className="result-dept">{r.department}</span>
                  <Link to="/doctors" className="btn btn-outline btn-sm">View Doctors</Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SymptomChecker;
