// src/components/AdminPanel.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { FiUsers, FiMessageSquare, FiCalendar, FiDollarSign } from "react-icons/fi";

const API = "http://localhost:5000";

// =============================
// Dashboard Home
// =============================
function AdminHome() {
  const [stats, setStats] = useState({
    users: 0,
    bookings: 0,
    messages: 0,
    revenue: 0
  });

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API}/api/admin/stats`);
        const data = await res.json();
        setStats(data);
      } catch (e) {
        console.error("Stats load error", e);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      {/* Analytics Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <div className="bg-slate-900 border border-slate-700 p-5 rounded-xl">
          <FiUsers className="text-sky-400 mb-3" size={26} />
          <div className="text-2xl font-semibold">{stats.users}</div>
          <div className="text-sm text-slate-400">Total Users</div>
        </div>

        <div className="bg-slate-900 border border-slate-700 p-5 rounded-xl">
          <FiCalendar className="text-green-400 mb-3" size={26} />
          <div className="text-2xl font-semibold">{stats.bookings}</div>
          <div className="text-sm text-slate-400">Bookings Made</div>
        </div>

        <div className="bg-slate-900 border border-slate-700 p-5 rounded-xl">
          <FiMessageSquare className="text-amber-400 mb-3" size={26} />
          <div className="text-2xl font-semibold">{stats.messages}</div>
          <div className="text-sm text-slate-400">AI Chat Messages</div>
        </div>

        <div className="bg-slate-900 border border-slate-700 p-5 rounded-xl">
          <FiDollarSign className="text-rose-400 mb-3" size={26} />
          <div className="text-2xl font-semibold">₹{stats.revenue}</div>
          <div className="text-sm text-slate-400">Total Revenue</div>
        </div>

      </div>

      {/* Empty space – Additional widgets */}
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-3">Upcoming Sessions</h3>
        <p className="text-slate-400 text-sm">This section will display upcoming counselor sessions.</p>
      </div>
    </div>
  );
}

// =============================
// Placeholder Sections
// =============================
function ManageResources() {
  return <div className="card">Add / Edit career resources here.</div>;
}

function ManageUsers() {
  return <div className="card">User list, approvals and analytics.</div>;
}

function ManagePricing() {
  return <div className="card">Pricing management — update plan prices.</div>;
}

function ManageFAQs() {
  return <div className="card">FAQ management — update questions.</div>;
}

// =============================
// Admin Panel Layout
// =============================
export default function AdminPanel() {
  return (
    <div className="p-6">

      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Admin Controls</h2>

        <nav className="flex gap-4">
          <Link to="/admin" className="hover:text-sky-400">Dashboard</Link>
          <Link to="/admin/resources" className="hover:text-sky-400">Resources</Link>
          <Link to="/admin/users" className="hover:text-sky-400">Users</Link>
          <Link to="/admin/pricing" className="hover:text-sky-400">Pricing</Link>
          <Link to="/admin/faqs" className="hover:text-sky-400">FAQs</Link>
        </nav>
      </div>

      {/* Routed Pages */}
      <Routes>
        <Route path="/" element={<AdminHome />} />
        <Route path="resources" element={<ManageResources />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="pricing" element={<ManagePricing />} />
        <Route path="faqs" element={<ManageFAQs />} />
      </Routes>

    </div>
  );
}
