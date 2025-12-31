import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import AddStudent from './components/Student/AddStudent'
import AllStudents from './components/Student/AllStudents'
import AddTeacher from './components/Teacher/AddTeacher'
import AllTeachers from './components/Teacher/AllTeachers'

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Home />} />
          <Route path="/students" element={<AllStudents />} />
          <Route path="/students/add" element={<AddStudent />} />
          <Route path="/teachers" element={<AllTeachers />} />
          <Route path="/teachers/add" element={<AddTeacher />} />
          {/* Add more routes as needed */}
        </Routes>
      </div>
    </Router>
  )
}

export default App
