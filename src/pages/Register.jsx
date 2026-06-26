import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', username: '', email: '', mobile: '' });
  const navigate = useNavigate();
  const setProfile = useStore((state) => state.setProfile);

  const handleSubmit = (e) => {
    e.preventDefault();
    setProfile(formData);
    navigate('/categories');
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#000', color: '#fff', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <form onSubmit={handleSubmit} style={{ width: '300px' }}>
        <input type="text" placeholder="Name" required onChange={(e) => setFormData({...formData, name: e.target.value})} style={inputStyle} />
        <input type="text" placeholder="Username" required onChange={(e) => setFormData({...formData, username: e.target.value})} style={inputStyle} />
        <input type="email" placeholder="Email" required onChange={(e) => setFormData({...formData, email: e.target.value})} style={inputStyle} />
        <input type="tel" placeholder="Mobile" required onChange={(e) => setFormData({...formData, mobile: e.target.value})} style={inputStyle} />
        <button type="submit" style={btnStyle}>Sign Up</button>
      </form>
    </div>
  );
};

const inputStyle = { width: '100%', padding: '10px', margin: '10px 0', backgroundColor: '#333', border: 'none', color: '#fff' };
const btnStyle = { width: '100%', padding: '10px', backgroundColor: '#72db72', border: 'none', cursor: 'pointer' };

export default Register;