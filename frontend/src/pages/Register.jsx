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
    <div className="auth-form">
      <h3>Register</h3>
      <form onSubmit={handleRegister}>
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="text" name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} required />
        <input type="text" name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        
        <h4>Teacher Information</h4>
        <input type="text" name="university_name" placeholder="University Name" value={formData.university_name} onChange={handleChange} required />
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input type="number" name="year_joined" placeholder="Year Joined" value={formData.year_joined} onChange={handleChange} required />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}
