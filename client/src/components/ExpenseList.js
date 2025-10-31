import React from 'react';
import ExpenseItem from './ExpenseItem';

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  if (!expenses || expenses.length === 0) return <p>No expenses yet.</p>;
  return (
    <div className="list">
      {expenses.map(exp => (
        <ExpenseItem key={exp._id} exp={exp} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}