import React from 'react';
import './App.css';

function EmployeeCard({ id, name, role, photo, onDelete }) {
  return (
    <div className="employee-card">
      <img src={photo} alt={name} />
      <h2>{name}</h2>
      <p>{role}</p>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}

export default EmployeeCard;
