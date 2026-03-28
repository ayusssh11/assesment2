import { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    async function fetchTeachers() {
      try {
        const response = await api.get('/teachers');
        setTeachers(response.data.teachers);
      } catch (err) {
        console.error("Failed to fetch Teachers", err);
      }
    }
    fetchTeachers();
  }, []);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2rem' }}>
        <h2>Teacher Directory</h2>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--secondary)' }}>
          {teachers.length} Professionals
        </span>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email Address</th>
            <th>Institution</th>
            <th>Gender</th>
            <th>Tenure</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map(t => (
            <tr key={t.id}>
              <td style={{ fontWeight: 600 }}>#{t.id}</td>
              <td style={{ fontWeight: 500 }}>{t.first_name} {t.last_name}</td>
              <td>{t.email}</td>
              <td>{t.university_name}</td>
              <td>
                <span style={{ textTransform: 'capitalize' }}>{t.gender}</span>
              </td>
              <td style={{ color: 'var(--secondary)' }}>{t.year_joined}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
