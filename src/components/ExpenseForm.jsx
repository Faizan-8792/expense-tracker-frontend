import React, { useState, useEffect } from 'react';

export default function ExpenseForm({ initial = {}, users = [], onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: '',
    date: '',
    userId: '',
    notes: '',
    ...initial
  });

  useEffect(() => setForm(prev => ({ ...prev, ...initial })), [initial]);

  const handle = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    // basic validation
    if (!form.title || !form.amount) return alert('Please add title and amount');
    const payload = {
      ...form,
      amount: Number(form.amount),
      date: form.date || new Date().toISOString()
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="title" value={form.title} onChange={handle} placeholder="Title" className="p-2 border rounded" />
        <input name="amount" value={form.amount} onChange={handle} placeholder="Amount" type="number" className="p-2 border rounded" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input name="category" value={form.category} onChange={handle} placeholder="Category (e.g., Food)" className="p-2 border rounded" />
        <input name="date" value={form.date ? form.date.slice(0,10) : ''} onChange={handle} placeholder="Date" type="date" className="p-2 border rounded" />
      </div>

      <div>
        <select name="userId" value={form.userId || ''} onChange={handle} className="p-2 border rounded w-full">
          <option value="">Select user (optional)</option>
          {users.map(u => <option key={u._id} value={u._id}>{u.name} — {u.email}</option>)}
        </select>
      </div>

      <textarea name="notes" value={form.notes} onChange={handle} placeholder="Notes" className="p-2 border rounded w-full" rows="3" />

      <div className="flex items-center gap-2">
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded border">Cancel</button>
      </div>
    </form>
  );
}
