import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';

const PharmacistDashboard = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const pharmacistName = localStorage.getItem('userName');

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/pharmacist/prescriptions');
        setPrescriptions(res.data);
      } catch (error) { console.error("Error fetching prescriptions", error); }
    };
    fetchPrescriptions();
  }, []);

  const handleDispense = (id) => {
    // For Phase 1, we will just visually remove it from the list
    alert('Medicine Dispensed!');
    setPrescriptions(prescriptions.filter(p => p.id !== id));
  };

  return (
    <div style={{ display: 'flex', width: '100vw', minHeight: '100vh' }}>
      <Sidebar role="Pharmacist" />
      <div style={{ flexGrow: 1, padding: '40px 40px 40px 20px' }}>
        <h1 style={{ margin: '0 0 10px 0' }}>Welcome, {pharmacistName}!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Manage incoming digital prescriptions and inventory.</p>
        
        <div className="glass-card" style={{ width: '100%', maxWidth: '800px', padding: '30px' }}>
          <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Pending Prescriptions</h3>
          <div style={{ maxHeight: '400px', overflowY: 'auto', textAlign: 'left', marginTop: '15px' }}>
            {prescriptions.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No pending orders.</p> : 
              prescriptions.map((rx, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px', borderRadius: '8px' }}>
                  <div>
                    <strong style={{ color: '#4A90E2', fontSize: '1.1em' }}>{rx.medicine}</strong> <br/>
                    <span style={{ fontSize: '0.9em' }}>Patient ID: {rx.patientId} | Doctor ID: {rx.doctorId}</span> <br/>
                    <span style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>Instructions: {rx.notes}</span>
                  </div>
                  <button onClick={() => handleDispense(rx.id)} style={{ width: '120px', margin: '0', background: '#2ecc71' }}>Dispense</button>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};
export default PharmacistDashboard;
