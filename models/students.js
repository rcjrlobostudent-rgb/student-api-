const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  course: { type: String, required: true },
  year_level: { type: Number, required: true },
  section: { type: String, required: true },
  gender: { type: String, required: true }
});

module.exports = mongoose.model('Student', studentSchema);
import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/students';

function App() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    firstname: '',
    lastname: '',
    course: '',
    year_level: '',
    section: '',
    gender: ''
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setStudents(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const startEdit = (student) => {
    setEditingId(student._id);
    setForm({
      firstname: student.firstname,
      lastname: student.lastname,
      course: student.course,
      year_level: student.year_level,
      section: student.section,
      gender: student.gender
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({
      firstname: '',
      lastname: '',
      course: '',
      year_level: '',
      section: '',
      gender: ''
    });
  };

  const saveStudent = async (e) => {
    e.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `${API}/${editingId}` : API;

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstname: form.firstname,
        lastname: form.lastname,
        course: form.course,
        year_level: Number(form.year_level),
        section: form.section,
        gender: form.gender
      })
    });

    if (res.ok) {
      await fetchStudents();
      cancelEdit();
    } else {
      console.error('Save failed');
    }
  };

  const deleteStudent = async (id) => {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setStudents((prev) => prev.filter((student) => student._id !== id));
      if (editingId === id) cancelEdit();
    }
  };

  return (
    <div>
      <h1>Student List</h1>

      <form onSubmit={saveStudent}>
        <input name="firstname" value={form.firstname} onChange={handleChange} placeholder="First name" required />
        <input name="lastname" value={form.lastname} onChange={handleChange} placeholder="Last name" required />
        <input name="course" value={form.course} onChange={handleChange} placeholder="Course" required />
        <input name="year_level" type="number" value={form.year_level} onChange={handleChange} placeholder="Year level" required />
        <input name="section" value={form.section} onChange={handleChange} placeholder="Section" required />
        <input name="gender" value={form.gender} onChange={handleChange} placeholder="Gender" required />

        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Year</th>
            <th>Section</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.firstname} {student.lastname}</td>
              <td>{student.course}</td>
              <td>{student.year_level}</td>
              <td>{student.section}</td>
              <td>{student.gender}</td>
              <td>
                <button onClick={() => startEdit(student)}>Edit</button>
                <button onClick={() => deleteStudent(student._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;