import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiDollarSign, FiHome, FiUsers } from 'react-icons/fi';

const NavLink = ({ to, children }) => {
  const loc = useLocation();
  const active = loc.pathname === to;
  return (
    <Link
      to={to}
      className={`px-3 py-2 rounded-md text-sm font-medium ${active ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`}
    >
      {children}
    </Link>
  );
};

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FiDollarSign className="text-2xl text-indigo-600" />
          <div>
            <Link to="/" className="font-semibold text-lg text-gray-800">Expense Tracker</Link>
            <div className="text-xs text-gray-500">Simple & clean</div>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          <NavLink to="/"><FiHome className="inline mr-1" />Home</NavLink>
          <NavLink to="/expenses"><FiDollarSign className="inline mr-1" />Expenses</NavLink>
          <NavLink to="/users"><FiUsers className="inline mr-1" />Users</NavLink>
        </nav>
      </div>
    </header>
  );
}
