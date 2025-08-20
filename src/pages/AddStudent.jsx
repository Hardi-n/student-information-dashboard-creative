
import React, { useState } from 'react'

export default function AddStudent() {
  const [name, setName] = useState('')
  const [roll, setRoll] = useState('')
  const [year, setYear] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const newStudent = { name, roll, year }
    const students = JSON.parse(localStorage.getItem('students')) || []
    students.push(newStudent)
    localStorage.setItem('students', JSON.stringify(students))
    alert('Student added!')
    setName('')
    setRoll('')
    setYear('')
  }

  return (
    <div>
      <h2>➕ Add Student</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div>
          <input type="text" placeholder="Roll No" value={roll} onChange={e => setRoll(e.target.value)} required />
        </div>
        <div>
          <input type="text" placeholder="Year" value={year} onChange={e => setYear(e.target.value)} required />
        </div>
        <button type="submit">Add</button>
      </form>
    </div>
  )
}
