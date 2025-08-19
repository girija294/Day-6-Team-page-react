import React, { useState } from 'react';
import './App.css';
import EmployeeCard from './EmployeeCard';

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [photo, setPhoto] = useState('');

  // Add new employee
  const addEmployee = (e) => {
    e.preventDefault();
    if (name.trim() === '' || role.trim() === '') {
      alert("Name and Role cannot be empty!");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name,
      role,
      photo: photo || "https://via.placeholder.com/150"
    };

    setEmployees([...employees, newEmployee]);
    setName('');
    setRole('');
    setPhoto('');
  };

  // Delete employee
  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="App">
      <nav className="navbar">
        <h1>Employee Directory</h1>
        <p>Total Employees: {employees.length}</p>
      </nav>

      <form className="employee-form" onSubmit={addEmployee}>
        <input 
          type="text" 
          placeholder="Enter name" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Enter role" 
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Enter photo URL" 
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
        />
        <button type="submit">Add Employee</button>
      </form>

      <div className="employee-list">
        {employees.map((emp) => (
          <EmployeeCard 
            key={emp.id}
            id={emp.id}
            name={emp.name}
            role={emp.role}
            photo={emp.photo}
            onDelete={deleteEmployee}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
