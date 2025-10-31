import React, { useEffect, useState } from 'react';
import API from './api';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchExpenses = async () => {
    try {
      const res = await API.get('/expenses');
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchExpenses(); }, []);

  const addExpense = async (data) => {
    try {
      const res = await API.post('/expenses', data);
      setExpenses(prev => [res.data, ...prev]);
    } catch (err) { console.error(err); }
  };

  const updateExpense = async (id, data) => {
    try {
      const res = await API.put(`/expenses/${id}`, data);
      setExpenses(prev => prev.map(e => (e._id === id ? res.data : e)));
      setEditing(null);
    } catch (err) { console.error(err); }
  };

  const deleteExpense = async (id) => {
    try {
      await API.delete(`/expenses/${id}`);
      setExpenses(prev => prev.filter(e => e._id !== id));
    } catch (err) { console.error(err); }
  };

  const total = expenses.reduce((s, e) => s + Number(e.amount), 0);

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Expense Tracker</h2>
        <p className="total">Total: <span>${total.toFixed(2)}</span></p>
      </aside>

      <main className="main">
        <div className="card">
          <ExpenseForm onAdd={addExpense} onUpdate={updateExpense} editing={editing} />
        </div>

        <div className="card">
          <h3>Expenses</h3>
          <ExpenseList expenses={expenses} onEdit={setEditing} onDelete={deleteExpense} />
        </div>
      </main>
    </div>
  );
}

export default App;