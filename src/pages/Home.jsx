import React, { useState } from "react";
import { getStatus } from "../services/api";
import useFetch from "../hooks/useFetch";

export default function Home() {
  const { data, loading, error } = useFetch(() => getStatus(), []);
  const [showStats, setShowStats] = useState(false);

  const mongoStatus = loading
    ? "Checking..."
    : error
    ? "Disconnected"
    : data?.mongodb || "Unknown";

  return (
    <div className="flex flex-col gap-6 max-w-5xl mx-auto p-6">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-2">💰 Expense Tracker</h1>
        <p className="text-lg opacity-90">
          Track your expenses effortlessly with a modern, fast, and connected
          web app. Your data is stored securely in MongoDB and managed with
          Node.js & Express for speed and reliability.
        </p>
      </div>

      {/* About App */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">
          📖 About This App
        </h2>
        <p className="text-gray-600 leading-relaxed">
          This Expense Tracker helps you record and analyze your spending
          habits. It’s designed to be simple yet powerful, allowing you to
          manage your personal or business expenses with ease.
        </p>
      </div>

      {/* Features */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          🚀 Features
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Add, edit, and delete expenses easily.</li>
          <li>View a complete history of your transactions.</li>
          <li>Organize expenses by category (e.g., Food, Travel, Shopping).</li>
          <li>Real-time data syncing with backend API.</li>
          <li>Responsive design — works on desktop and mobile.</li>
        </ul>
      </div>

      {/* Use Cases */}
      <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          💡 Use Cases
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Track monthly budgets and avoid overspending.</li>
          <li>Keep records of business expenses for tax purposes.</li>
          <li>Monitor shared expenses with family or roommates.</li>
          <li>Analyze spending habits to save more money.</li>
        </ul>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold mb-1">Backend</h2>
          <p className="text-green-600 font-medium">✅ Running</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-lg font-semibold mb-1">MongoDB</h2>
          <p
            className={
              mongoStatus === "Connected"
                ? "text-green-600 font-medium"
                : "text-red-500 font-medium"
            }
          >
            {mongoStatus}
          </p>
        </div>
      </div>

      {/* Show/Hide MongoDB Details */}
      <div className="bg-white p-6 rounded-xl shadow">
        <button
          onClick={() => setShowStats(!showStats)}
          className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
        >
          {showStats ? "Hide Server Details" : "Show Server Details"}
        </button>

        {showStats && (
          <div className="mt-4 bg-gray-50 p-4 rounded border border-gray-200 overflow-auto">
            <h3 className="font-medium mb-2">📡 Raw Server Response</h3>
            <pre className="text-sm text-gray-700">
              {loading
                ? "Loading..."
                : error
                ? JSON.stringify(error, null, 2)
                : JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
