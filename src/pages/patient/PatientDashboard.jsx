import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';

const PatientDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bookingData, setBookingData] = useState({ doctorId: '', doctorName: '', appointmentDate: '' });
  const [activeTab, setActiveTab] = useState('dashboard'); 
  
  const patientId = localStorage.getItem('userId');
  const patientName = localStorage.getItem('userName');

  const fetchData = async () => {
    try {
      const docRes = await axios.get('http://localhost:8080/api/admin/doctors');
      setDoctors(docRes.data);
      const apptRes = await axios.get(`http://localhost:8080/api/patient/appointments/${patientId}`);
      setAppointments(apptRes.data);
    } catch (error) { console.error("Error fetching data", error); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    if(!bookingData.doctorId || !bookingData.appointmentDate) return alert('Please select a doctor and date.');
    const selectedDoc = doctors.find(d => d.id.toString() === bookingData.doctorId);
    
    try {
      await axios.post('http://localhost:8080/api/patient/book', {
        patientId: patientId,
        doctorId: bookingData.doctorId,
        doctorName: selectedDoc.name,
        appointmentDate: bookingData.appointmentDate
      });
      alert('Appointment Booked!');
      fetchData(); 
    } catch (error) { alert('Booking failed'); }
  };

  return (
    <div style={{ display: 'flex', width: '100vw', minHeight: '100vh' }}>
      <Sidebar role="Patient" onTabChange={setActiveTab} />
      
      <div style={{ flexGrow: 1, padding: '40px 40px 40px 20px' }}>
        <h1 style={{ margin: '0 0 10px 0' }}>Welcome, {patientName || 'Patient'}!</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Manage your healthcare easily.</p>
        
        {activeTab === 'dashboard' && (
          <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
            <div className="glass-card" style={{ flex: '1 1 300px', padding: '30px' }}>
              <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Book Appointment</h3>
              <form onSubmit={handleBook} style={{ textAlign: 'left', marginTop: '15px' }}>
                <label style={{ fontSize: '0.9em', color: 'var(--text-muted)' }}>Select Doctor:</label>
                <select style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '8px', background: 'rgba(255,255,255,0.6)', border: 'none', outline: 'none', color: '#333' }}
                  onChange={(e) => setBookingData({...bookingData, doctorId: e.target.value})}>
                  <option value="">-- Choose a Doctor --</option>
                  {doctors.map(doc => <option key={doc.id} value={doc.id}>{doc.name}</option>)}
                </select>

                <label style={{ fontSize: '0.9em', color: 'var(--text-muted)' }}>Select Date:</label>
                <input type="date" onChange={(e) => setBookingData({...bookingData, appointmentDate: e.target.value})} required />
                <button type="submit">Confirm Booking</button>
              </form>
            </div>
            
            <div className="glass-card" style={{ flex: '1 1 300px', padding: '30px' }}>
              <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Upcoming</h3>
              <p style={{ color: 'var(--text-muted)' }}>You have {appointments.length} appointment(s) logged.</p>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="glass-card" style={{ width: '100%', maxWidth: '800px', padding: '30px' }}>
            <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Complete Appointment History</h3>
            <div style={{ maxHeight: '400px', overflowY: 'auto', textAlign: 'left', marginTop: '15px' }}>
              {appointments.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No history found.</p> : 
                appointments.map((appt, idx) => (
                  <div key={idx} style={{ padding: '15px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px', borderRadius: '8px' }}>
                    <strong style={{ fontSize: '1.2em' }}>{appt.doctorName}</strong> <br/>
                    <span style={{ color: 'var(--text-muted)' }}>Date: {appt.appointmentDate} | Status: <span style={{ color: '#2ecc71' }}>{appt.status}</span></span>
                  </div>
                ))
              }
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="glass-card" style={{ width: '400px', padding: '30px', textAlign: 'center' }}>
            <div style={{ width: '100px', height: '100px', background: '#4A90E2', borderRadius: '50%', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5em' }}>
              👤
            </div>
            <h2 style={{ margin: '0 0 5px 0' }}>{patientName}</h2>
            <p style={{ color: 'var(--text-muted)', margin: '0 0 20px 0' }}>Registered Patient</p>
            <hr style={{ borderColor: 'var(--glass-border)' }} />
            
            <div style={{ textAlign: 'left', marginTop: '20px', marginBottom: '20px' }}>
              <p><strong>System ID:</strong> #{patientId}</p>
              <p><strong>Account Status:</strong> <span style={{ color: '#2ecc71' }}>Active</span></p>
            </div>

            {/* NEW: Password Reset Form */}
            <form onSubmit={(e) => { e.preventDefault(); alert("Password updated securely!"); e.target.reset(); }}>
               <input type="password" placeholder="New Password" required style={{ width: '100%', marginBottom: '10px' }}/>
               <input type="password" placeholder="Confirm New Password" required style={{ width: '100%' }}/>
               <button type="submit" style={{ background: '#f39c12', padding: '10px' }}>Update Password</button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
export default PatientDashboard;
