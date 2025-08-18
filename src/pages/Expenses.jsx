import React, { useEffect, useState } from 'react';
import { getExpenses, getUsers, createExpense, updateExpense, deleteExpense } from '../services/api';
import ExpenseList from '../components/ExpenseList';
import ExpenseForm from '../components/ExpenseForm';
import Modal from '../components/Modal';

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [users, setUsers] = useState([]);
  const [usersMap, setUsersMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [expRes, usersRes] = await Promise.all([getExpenses(), getUsers()]);
      setExpenses(Array.isArray(expRes) ? expRes : []);
      setUsers(Array.isArray(usersRes) ? usersRes : []);
      const map = (usersRes || []).reduce((acc, u) => { acc[u._id] = u; return acc; }, {});
      setUsersMap(map);
    } catch (err) {
      alert(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (payload) => {
    try {
      const newExp = await createExpense(payload);
      setExpenses(prev => [newExp, ...prev]);
      setOpen(false);
    } catch (err) {
      alert(err.message || 'Failed to create expense');
    }
  };

  const handleEdit = (exp) => {
    setEditing(exp);
    setOpen(true);
  };

  const handleUpdate = async (payload) => {
    try {
      const updated = await updateExpense(editing._id, payload);
      setExpenses(prev => prev.map(e => e._id === updated._id ? updated : e));
      setEditing(null);
      setOpen(false);
    } catch (err) {
      alert(err.message || 'Failed to update expense');
    }
  };

  const handleDelete = async (exp) => {
    if (!confirm('Delete this expense?')) return;
    try {
      await deleteExpense(exp._id);
      setExpenses(prev => prev.filter(e => e._id !== exp._1d && e._id !== exp._id));
    } catch (err) {
      alert(err.message || 'Failed to delete expense');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Expenses</h2>
        <div>
          <button onClick={() => { setEditing(null); setOpen(true); }} className="bg-indigo-600 text-white px-4 py-2 rounded">New Expense</button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        {loading ? <div>Loading...</div> : (
          <ExpenseList expenses={expenses} usersMap={usersMap} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>

      <Modal open={open} onClose={() => { setOpen(false); setEditing(null); }} title={editing ? 'Edit Expense' : 'New Expense'}>
        <ExpenseForm initial={editing || {}} users={users} onSubmit={editing ? handleUpdate : handleCreate} onCancel={() => { setOpen(false); setEditing(null); }} />
      </Modal>
    </div>
  );
}
