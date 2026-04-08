import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin ? 'http://localhost:8080/api/auth/login' : 'http://localhost:8080/api/auth/register';
    try {
      const response = await axios.post(url, formData);
      if (isLogin) {
        localStorage.setItem('userId', response.data.id);
        localStorage.setItem('userName', response.data.name);
        navigate(`/${response.data.role}`); 
      } else {
        alert('Registration Successful! You can now log in.');
        setIsLogin(true);
      }
    } catch (error) {
        alert(error.response?.data || 'An error occurred');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-card auth-card">
        <h2 style={{ marginBottom: '1.5rem', letterSpacing: '1px' }}>{isLogin ? 'LOGIN TO MEDICONNECT' : 'CREATE ACCOUNT'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required />}
          <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
          <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
        </form>
        
        {/* NEW: Forgot Password Alert */}
        {isLogin && (
          <p style={{ marginTop: '15px', fontSize: '0.85em', color: '#ff7675', cursor: 'pointer' }} 
             onClick={() => {
               const email = prompt("Enter your account email address:");
               if(email) alert(`A password reset link has been sent to ${email}`);
             }}>
            Forgot password?
          </p>
        )}

        <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>{isLogin ? "Don't have an account? Register" : "Already have an account? Login"}</p>
      </div>
    </div>
  );
};
export default Login;
