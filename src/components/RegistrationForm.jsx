import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

const RegistrationForm = () => {
  const [data, setData] = useState({ name: '', username: '', email: '', mobile: '' });
  const navigate = useNavigate();
  const setUser = useStore((state) => state.setUser);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser(data);
    navigate('/categories');
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <input type="text" placeholder="Name" onChange={(e) => setData({...data, name: e.target.value})} className="block w-full mb-2 p-2 border" required />
      <input type="text" placeholder="Username" onChange={(e) => setData({...data, username: e.target.value})} className="block w-full mb-2 p-2 border" required />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">Submit</button>
    </form>
  );
};
export default RegistrationForm;