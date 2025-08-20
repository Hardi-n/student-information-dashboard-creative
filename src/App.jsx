
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import StudentList from './pages/StudentList'
import AddStudent from './pages/AddStudent'

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', background: '#0f172a', minHeight: '100vh', color: 'white' }}>
      <nav style={{ background: '#1e293b', padding: '10px', display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
        <Link to="/students" style={{ color: 'white', textDecoration: 'none' }}>Students</Link>
        <Link to="/students/add" style={{ color: 'white', textDecoration: 'none' }}>Add Student</Link>
      </nav>
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/add" element={<AddStudent />} />
        </Routes>
      </div>
    </div>
  )
}
