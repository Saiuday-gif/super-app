import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

const Categories = () => {
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();
  const setCategories = useStore((state) => state.setCategories);
  
  const categories = ['Action', 'Comedy', 'Drama', 'Music', 'Sports', 'Thriller', 'Fantasy', 'Romance'];

  const toggleCategory = (cat) => {
    setSelected(prev => prev.includes(cat) ? prev.filter(i => i !== cat) : [...prev, cat]);
  };

  const handleContinue = () => {
    if (selected.length >= 3) {
      setCategories(selected);
      navigate('/movies');
    }
  };

  return (
    <div style={{ backgroundColor: '#000', minHeight: '100vh', color: '#fff', padding: '50px' }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold' }}>Super App</h1>
      <p style={{ fontSize: '1.5rem', marginBottom: '40px' }}>Choose your entertainment category</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '20px' }}>
        {categories.map((cat) => (
          <div key={cat} onClick={() => toggleCategory(cat)}
            style={{ 
              padding: '30px', border: selected.includes(cat) ? '4px solid #72db72' : '2px solid #333',
              backgroundColor: selected.includes(cat) ? '#72db72' : '#1a1a1a', borderRadius: '15px', 
              textAlign: 'center', cursor: 'pointer', fontSize: '1.2rem', transition: '0.3s'
            }}>
            {cat}
          </div>
        ))}
      </div>
      
      <button onClick={handleContinue} disabled={selected.length < 3}
        style={{ 
          marginTop: '50px', padding: '15px 50px', backgroundColor: selected.length < 3 ? '#333' : '#72db72', 
          color: '#000', borderRadius: '30px', border: 'none', fontSize: '1.2rem', cursor: 'pointer' 
        }}>
        Continue
      </button>
    </div>
  );
};

export default Categories;