import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [prescriptionData, setPrescriptionData] = useState({ patientId: '', patientName: '', medicine: '', notes: '' });
  
  const doctorId = localStorage.getItem('userId');
  const doctorName = localStorage.getItem('userName');

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/doctor/appointments/${doctorId}`);
      setAppointments(res.data);
    } catch (error) { console.error("Error fetching appointments", error); }
  };

  useEffect(() => { fetchAppointments(); }, [doctorId]);

  const handlePrescribe = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/doctor/prescription', {
        doctorId: doctorId,
        ...prescriptionData
      });
      alert('Prescription Sent to Pharmacy!');
      setPrescriptionData({ patientId: '', patientName: '', medicine: '', notes: '' });
    } catch (error) { alert('Failed to send prescription'); }
  };

  // NEW: Doctor can delete a patient from the system
  const handleDeletePatient = async (patientId, e) => {
    e.stopPropagation(); // Prevents the prescription form from auto-filling when clicking delete
    if (window.confirm("Are you sure you want to remove this patient from the system entirely?")) {
      try {
        await axios.delete(`http://localhost:8080/api/admin/delete-user/${patientId}`);
        alert('Patient removed from the system.');
        fetchAppointments(); // Refresh the list
      } catch (error) { alert('Error deleting patient'); }
    }
  };

  return (
    <div style={{ display: 'flex', width: '100vw', minHeight: '100vh' }}>
      <Sidebar role="Doctor" />
      <div style={{ flexGrow: 1, padding: '40px 40px 40px 20px' }}>
        <h1 style={{ margin: '0 0 10px 0' }}>Welcome, {doctorName}!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Manage your patient appointments and prescriptions.</p>
        
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
          
          <div className="glass-card" style={{ flex: '1 1 300px', padding: '30px' }}>
            <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Today's Appointments</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto', textAlign: 'left', marginTop: '15px' }}>
              {appointments.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No appointments scheduled.</p> : 
                appointments.map((appt, idx) => (
                  <div key={idx} style={{ position: 'relative', padding: '15px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px', borderRadius: '8px', cursor: 'pointer' }}
                       onClick={() => setPrescriptionData({ ...prescriptionData, patientId: appt.patientId, patientName: 'Patient ID: ' + appt.patientId })}>
                    <strong>Patient #{appt.patientId}</strong> <br/>
                    <span style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>Date: {appt.appointmentDate}</span>
                    <p style={{ fontSize: '0.8em', color: '#4A90E2', margin: '5px 0 0 0' }}>Click to prescribe</p>
                    
                    {/* NEW: Delete Patient Button */}
                    <button onClick={(e) => handleDeletePatient(appt.patientId, e)} style={{ position: 'absolute', top: '10px', right: '10px', width: 'auto', padding: '5px 10px', fontSize: '0.75em', background: '#e74c3c', margin: 0 }}>
                      Remove Patient
                    </button>
                  </div>
                ))
              }
            </div>
          </div>

          <div className="glass-card" style={{ flex: '1 1 300px', padding: '30px' }}>
            <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Issue Prescription</h3>
            <form onSubmit={handlePrescribe} style={{ textAlign: 'left', marginTop: '15px' }}>
              <input type="text" placeholder="Selected Patient" value={prescriptionData.patientName} readOnly style={{ background: 'rgba(255,255,255,0.3)' }} required />
              <input type="text" placeholder="Medicine Name" value={prescriptionData.medicine} onChange={(e) => setPrescriptionData({...prescriptionData, medicine: e.target.value})} required />
              <input type="text" placeholder="Dosage/Notes (e.g., 1 tablet twice a day)" value={prescriptionData.notes} onChange={(e) => setPrescriptionData({...prescriptionData, notes: e.target.value})} required />
              <button type="submit">Send to Pharmacy</button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};
export default DoctorDashboard;
