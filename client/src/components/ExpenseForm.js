import React, { useEffect, useState } from 'react';

const initial = { title: '', amount: '', date: '' };

export default function ExpenseForm({ onAdd, editing, onUpdate }) {
  const [form, setForm] = useState(initial);

  useEffect(() => {
    if (editing) {
      setForm({ title: editing.title, amount: editing.amount, date: editing.date ? editing.date.slice(0,10) : '' });
    } else setForm(initial);
  }, [editing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return alert('fill title and amount');
    const payload = { title: form.title, amount: Number(form.amount), date: form.date || new Date() };

    if (editing) onUpdate(editing._id, payload);
    else onAdd(payload);

    setForm(initial);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} type="number" step="0.01" />
      <input name="date" value={form.date} onChange={handleChange} type="date" />
      <button type="submit">{editing ? 'Update' : 'Add'}</button>
    </form>
  );
}