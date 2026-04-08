import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';

const AdminDashboard = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [allPrescriptions, setAllPrescriptions] = useState([]);
  const [stats, setStats] = useState({ doctors: 0, patients: 0, appointments: 0, prescriptions: 0 });
  const [activeTab, setActiveTab] = useState('dashboard');

  const fetchData = async () => {
    try {
      const docRes = await axios.get('http://localhost:8080/api/admin/doctors');
      setDoctors(docRes.data);
      
      const patRes = await axios.get('http://localhost:8080/api/admin/patients');
      setPatients(patRes.data);

      const statRes = await axios.get('http://localhost:8080/api/admin/stats');
      setStats(statRes.data);
      
      const rxRes = await axios.get('http://localhost:8080/api/pharmacist/prescriptions');
      setAllPrescriptions(rxRes.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleCreateDoctor = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/admin/create-doctor', formData);
      alert('Doctor Created Successfully!');
      setFormData({ name: '', email: '', password: '' });
      fetchData(); 
    } catch (error) { alert(error.response?.data || 'Error creating doctor'); }
  };

  const handleDeleteUser = async (id, role) => {
    if (window.confirm(`Are you sure you want to delete this ${role} from the system?`)) {
      try {
        await axios.delete(`http://localhost:8080/api/admin/delete-user/${id}`);
        alert(`${role} removed successfully.`);
        fetchData(); 
      } catch (error) { alert(`Error deleting ${role}`); }
    }
  };

  return (
    <div style={{ display: 'flex', width: '100vw', minHeight: '100vh' }}>
      <Sidebar role="Admin" onTabChange={setActiveTab} />
      
      <div style={{ flexGrow: 1, padding: '40px 40px 40px 20px' }}>
        <h1 style={{ margin: '0 0 10px 0' }}>Admin Dashboard</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Manage hospital staff, records, and analytics.</p>
        
        {activeTab === 'dashboard' && (
          <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
            
            <div className="glass-card" style={{ flex: '1 1 300px', padding: '30px' }}>
              <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Register New Doctor</h3>
              <form onSubmit={handleCreateDoctor}>
                <input type="text" placeholder="Dr. Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                <input type="password" placeholder="Temporary Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                <button type="submit">Create Doctor Account</button>
              </form>
            </div>

            <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Active Doctors List */}
              <div className="glass-card" style={{ padding: '30px' }}>
                <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Active Doctors</h3>
                <div style={{ maxHeight: '200px', overflowY: 'auto', textAlign: 'left', marginTop: '15px' }}>
                  {doctors.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No doctors registered yet.</p> : 
                    doctors.map((doc, index) => (
                      <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px', borderRadius: '8px' }}>
                        <div>
                          <strong>{doc.name}</strong> <br/>
                          <span style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>{doc.email}</span>
                        </div>
                        <button onClick={() => handleDeleteUser(doc.id, 'Doctor')} style={{ background: '#e74c3c', width: '80px', padding: '8px', margin: 0, fontSize: '0.8em' }}>Delete</button>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* NEW: Active Patients List */}
              <div className="glass-card" style={{ padding: '30px' }}>
                <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Registered Patients</h3>
                <div style={{ maxHeight: '200px', overflowY: 'auto', textAlign: 'left', marginTop: '15px' }}>
                  {patients.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No patients registered yet.</p> : 
                    patients.map((pat, index) => (
                      <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px', borderRadius: '8px' }}>
                        <div>
                          <strong>{pat.name}</strong> <br/>
                          <span style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>{pat.email}</span>
                        </div>
                        <button onClick={() => handleDeleteUser(pat.id, 'Patient')} style={{ background: '#e74c3c', width: '80px', padding: '8px', margin: 0, fontSize: '0.8em' }}>Delete</button>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'stats' && (
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div className="glass-card" style={{ flex: '1 1 200px', padding: '40px 20px', textAlign: 'center' }}><h1 style={{ fontSize: '3.5em', margin: '0', color: '#4A90E2' }}>{stats.patients}</h1><h3 style={{ margin: '10px 0 0 0', color: 'var(--text-muted)' }}>Total Patients</h3></div>
            <div className="glass-card" style={{ flex: '1 1 200px', padding: '40px 20px', textAlign: 'center' }}><h1 style={{ fontSize: '3.5em', margin: '0', color: '#2ecc71' }}>{stats.doctors}</h1><h3 style={{ margin: '10px 0 0 0', color: 'var(--text-muted)' }}>Total Doctors</h3></div>
            <div className="glass-card" style={{ flex: '1 1 200px', padding: '40px 20px', textAlign: 'center' }}><h1 style={{ fontSize: '3.5em', margin: '0', color: '#f1c40f' }}>{stats.appointments}</h1><h3 style={{ margin: '10px 0 0 0', color: 'var(--text-muted)' }}>Total Appointments</h3></div>
            <div className="glass-card" style={{ flex: '1 1 200px', padding: '40px 20px', textAlign: 'center' }}><h1 style={{ fontSize: '3.5em', margin: '0', color: '#e74c3c' }}>{stats.prescriptions}</h1><h3 style={{ margin: '10px 0 0 0', color: 'var(--text-muted)' }}>Total Prescriptions</h3></div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="glass-card" style={{ width: '100%', maxWidth: '900px', padding: '30px' }}>
            <h3 style={{ marginTop: 0, borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>Hospital Prescription Master Log</h3>
            <div style={{ maxHeight: '400px', overflowY: 'auto', textAlign: 'left', marginTop: '15px' }}>
              {allPrescriptions.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No prescriptions in the system.</p> : 
                allPrescriptions.map((rx, idx) => (
                  <div key={idx} style={{ padding: '15px', background: 'rgba(255,255,255,0.1)', marginBottom: '10px', borderRadius: '8px' }}>
                    <strong style={{ color: '#4A90E2', fontSize: '1.1em' }}>{rx.medicine}</strong>
                    <span style={{ float: 'right', fontSize: '0.9em', color: 'var(--text-muted)' }}>Dr. ID: {rx.doctorId} | Patient ID: {rx.patientId}</span>
                    <p style={{ margin: '8px 0 0 0', color: '#eee' }}>Instructions: {rx.notes}</p>
                  </div>
                ))
              }
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
