
import React, { useState, useEffect } from 'react'

export default function StudentList() {
  const [students, setStudents] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('students')) || []
    setStudents(data)
  }, [])

  return (
    <div>
      <h2>👨‍🎓 Students List</h2>
      {students.length === 0 ? (
        <p>No students found. Try adding one!</p>
      ) : (
        <ul>
          {students.map((s, i) => (
            <li key={i}>{s.name} - {s.roll} - {s.year}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
