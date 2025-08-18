import React, { useState, useEffect } from 'react';
import { getUsers, createUser, deleteUser } from '../services/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '' });

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data || []);
    } catch (err) {
      alert(err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const u = await createUser(form);
      setUsers(prev => [u, ...prev]);
      setForm({ name: '', email: '' });
    } catch (err) {
      alert(err.message || 'Failed to create user');
    }
  };

  const removeUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user and all their expenses?')) return;

    try {
      await deleteUser(id);
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete user');
    }
  };

  return (
    <div className="space-y-4">
      {/* Add User Form */}
      <div className="bg-white p-4 rounded shadow">
        <form onSubmit={submit} className="flex gap-2">
          <input
            required
            name="name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="Name"
            className="p-2 border rounded w-1/3"
          />
          <input
            required
            name="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            placeholder="Email"
            type="email"
            className="p-2 border rounded w-1/3"
          />
          <button className="bg-indigo-600 text-white px-4 rounded hover:bg-indigo-700">
            Add
          </button>
        </form>
      </div>

      {/* User List */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-medium mb-2">Users</h3>
        {loading ? (
          <div>Loading...</div>
        ) : users.length === 0 ? (
          <div className="text-gray-500">No users found</div>
        ) : (
          <ul className="space-y-2">
            {users.map(u => (
              <li
                key={u._id}
                className="p-2 border rounded flex justify-between items-center"
              >
                <span>
                  {u.name} — <span className="text-sm text-gray-500">{u.email}</span>
                </span>
                <button
                  onClick={() => removeUser(u._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
