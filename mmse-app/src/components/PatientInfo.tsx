import { useState } from 'react';

interface PatientInfoProps {
  onStart: (name: string, date: string) => void;
}

export default function PatientInfo({ onStart }: PatientInfoProps) {
  const [patientName, setPatientName] = useState('');
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (patientName.trim()) {
      onStart(patientName, today);
    }
  };

  return (
    <div className="patient-info-container">
      <div className="patient-info-card">
        <h1>Test MMSE</h1>
        <p className="subtitle">Mini Mental State Examination</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="patientName">Nom du patient</label>
            <input
              type="text"
              id="patientName"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Entrez le nom du patient"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="testDate">Date du test</label>
            <input
              type="date"
              id="testDate"
              value={today}
              disabled
            />
          </div>

          <button type="submit" className="btn-primary">
            Commencer le test
          </button>
        </form>
      </div>
    </div>
  );
}
