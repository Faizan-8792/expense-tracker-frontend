import React from 'react';
import { formatCurrency, formatDate } from '../utils/format';

export default function ExpenseList({ expenses = [], usersMap = {}, onEdit, onDelete }) {
  if (!expenses.length) return <div className="text-gray-500">No expenses yet.</div>;

  return (
    <div className="space-y-3">
      {expenses.map(exp => (
        <div key={exp._id} className="bg-white p-4 shadow rounded flex items-center justify-between">
          <div>
            <div className="font-semibold">{exp.title}</div>
            <div className="text-sm text-gray-500">{exp.category} • {formatDate(exp.date)}</div>
            <div className="text-sm text-gray-500">User: {usersMap[exp.userId]?.name || '-'}</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-lg font-semibold">{formatCurrency(exp.amount)}</div>
            <div className="flex gap-2">
              <button onClick={() => onEdit(exp)} className="px-3 py-1 text-sm border rounded text-indigo-600">Edit</button>
              <button onClick={() => onDelete(exp)} className="px-3 py-1 text-sm border rounded text-red-600">Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
