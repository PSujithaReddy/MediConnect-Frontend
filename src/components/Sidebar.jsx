import { useNavigate } from 'react-router-dom';

const Sidebar = ({ role, onTabChange }) => {
  const navigate = useNavigate();
  
  // Define custom buttons for each role!
  const patientTabs = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'history', icon: '📅', label: 'Appointment History' },
    { id: 'profile', icon: '👤', label: 'My Health Profile' }
  ];

  const adminTabs = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'stats', icon: '📊', label: 'Analytics' },
    { id: 'prescriptions', icon: '💊', label: 'All Prescriptions' }
  ];

  // Pick the right list based on who is logged in
  const tabs = role === 'Patient' ? patientTabs : (role === 'Admin' ? adminTabs : [{ id: 'dashboard', icon: '🏠', label: 'Dashboard' }]);

  return (
    <div className="glass-card" style={{ width: '260px', minHeight: '95vh', margin: '20px', display: 'flex', flexDirection: 'column', padding: '25px' }}>
      <h2 style={{ textAlign: 'center', margin: '0 0 5px 0', letterSpacing: '1px' }}>MediConnect</h2>
      <div style={{ textAlign: 'center', fontSize: '0.9em', color: 'var(--text-muted)', marginBottom: '25px' }}>{role} Portal</div>
      
      <hr style={{ width: '100%', borderColor: 'var(--glass-border)', marginBottom: '25px' }} />
      
      <ul style={{ listStyle: 'none', padding: 0, flexGrow: 1 }}>
        {tabs.map(tab => (
          <li key={tab.id} onClick={() => onTabChange ? onTabChange(tab.id) : null} 
              style={{ padding: '15px', cursor: 'pointer', borderRadius: '8px', transition: '0.3s', marginBottom: '10px' }} 
              onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'} 
              onMouseOut={e => e.currentTarget.style.background='transparent'}>
            {tab.icon} {tab.label}
          </li>
        ))}
      </ul>
      
      <button onClick={() => navigate('/login')} style={{ background: '#ef4444', marginTop: 'auto' }}>
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
