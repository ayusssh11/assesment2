import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    university_name: '',
    gender: 'male',
    year_joined: '2024'
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register', formData);
      alert('Registration Successful. Please Login.');
      navigate('/login');
    } catch (err) {
      console.error("Full Registration Error:", err.response || err);
      const serverMessage = err.response?.data?.messages || err.response?.data?.error || err.message;
      alert(`Registration Error:\n${JSON.stringify(serverMessage, null, 2)}`);
    }
  };

  return (
    <div className="auth-form" style={{ maxWidth: '600px' }}>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} required />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="first_name">First Name</label>
            <input id="first_name" type="text" name="first_name" placeholder="John" value={formData.first_name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="last_name">Last Name</label>
            <input id="last_name" type="text" name="last_name" placeholder="Doe" value={formData.last_name} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
        </div>
        
        <h3 style={{ marginTop: '2rem', marginBottom: '1rem', fontSize: '1.25rem' }}>Teacher Profile</h3>
        
        <div className="form-group">
          <label htmlFor="university_name">University</label>
          <input id="university_name" type="text" name="university_name" placeholder="University of Excellence" value={formData.university_name} onChange={handleChange} required />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="year_joined">Year Joined</label>
            <input id="year_joined" type="number" name="year_joined" placeholder="2024" value={formData.year_joined} onChange={handleChange} required />
          </div>
        </div>

        <button type="submit">Create Account</button>
      </form>
    </div>
  );
}
