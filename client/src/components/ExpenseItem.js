import React from 'react';

export default function ExpenseItem({ exp, onEdit, onDelete }) {
  const d = new Date(exp.date);
  return (
    <div className="item">
      <div>
        <div className="title">{exp.title}</div>
        <div className="date">{d.toLocaleDateString()}</div>
      </div>
      <div className="right">
        <div className="amount">${Number(exp.amount).toFixed(2)}</div>
        <button className="edit" onClick={() => onEdit(exp)}>Edit</button>
        <button className="delete" onClick={() => onDelete(exp._id)}>Delete</button>
      </div>
    </div>
  );
}