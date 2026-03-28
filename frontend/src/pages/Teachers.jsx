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
    <div>
      <h3>Teachers DataTable</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>University</th>
            <th>Gender</th>
            <th>Year Joined</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.first_name} {t.last_name}</td>
              <td>{t.email}</td>
              <td>{t.university_name}</td>
              <td>{t.gender}</td>
              <td>{t.year_joined}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
