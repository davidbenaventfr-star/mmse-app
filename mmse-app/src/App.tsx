import { useState } from 'react';
import PatientInfo from './components/PatientInfo';
import TestView from './components/TestView';
import './App.css';

function App() {
  const [testStarted, setTestStarted] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [testDate, setTestDate] = useState('');

  const handleStart = (name: string, date: string) => {
    setPatientName(name);
    setTestDate(date);
    setTestStarted(true);
  };

  const handleComplete = () => {
    setTestStarted(false);
    setPatientName('');
    setTestDate('');
  };

  return (
    <div className="app">
      {!testStarted ? (
        <PatientInfo onStart={handleStart} />
      ) : (
        <TestView
          patientName={patientName}
          testDate={testDate}
          onComplete={handleComplete}
        />
      )}
    </div>
  );
}

export default App;
