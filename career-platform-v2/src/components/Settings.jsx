// src/components/Settings.jsx
import React, { useState } from "react";
import { useAuth } from "../lib/auth";
import ThemeToggle from "./ThemeToggle";

export default function Settings() {
  const { user, logout } = useAuth();

  // Fake state (extend later)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [plan, setPlan] = useState("Free");
  const [language, setLanguage] = useState("English");
  const [timezone, setTimezone] = useState("India Standard Time");

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Title */}
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* SECTION: Profile */}
      <section className="card">
        <h2 className="text-lg font-semibold mb-4">Profile</h2>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-xl">
            {user.name?.charAt(0)?.toUpperCase()}
          </div>

          <div className="flex-1">
            <p className="text-white font-medium">{user.name}</p>
            <p className="text-slate-400 text-sm">{user.email}</p>
            <span className="mt-1 inline-block text-xs px-2 py-1 rounded bg-slate-800 border border-slate-700">
              {user.role}
            </span>
          </div>

          <button className="btn border border-slate-700">Edit Profile</button>
        </div>
      </section>

      {/* SECTION: Theme */}
      <section className="card">
        <h2 className="text-lg font-semibold mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <span>Theme</span>
          <ThemeToggle />
        </div>
      </section>

      {/* SECTION: Account Plan */}
      <section className="card">
        <h2 className="text-lg font-semibold mb-4">Account Plan</h2>

        <p className="text-slate-300 mb-2">Current Plan: <strong>{plan}</strong></p>

        <div className="flex gap-3">
          <button
            onClick={() => setPlan("Pro")}
            className="btn bg-sky-600 text-white"
          >
            Upgrade to Pro
          </button>

          <button
            onClick={() => setPlan("Team")}
            className="btn border border-slate-700"
          >
            Switch to Team
          </button>
        </div>
      </section>

      {/* SECTION: App Preferences */}
      <section className="card">
        <h2 className="text-lg font-semibold mb-4">Preferences</h2>

        {/* Notifications Toggle */}
        <div className="flex items-center justify-between mb-4">
          <span>Enable Notifications</span>
          <button
            onClick={() => setNotificationsEnabled(!notificationsEnabled)}
            className={`px-4 py-1 rounded-lg text-sm ${
              notificationsEnabled
                ? "bg-sky-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
          >
            {notificationsEnabled ? "On" : "Off"}
          </button>
        </div>

        {/* Language Select */}
        <div className="flex items-center justify-between mb-4">
          <span>Language</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded p-2 text-sm"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
            <option>Tamil</option>
          </select>
        </div>

        {/* Timezone Select */}
        <div className="flex items-center justify-between">
          <span>Timezone</span>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded p-2 text-sm"
          >
            <option>India Standard Time</option>
            <option>Pacific Standard Time</option>
            <option>Eastern Time</option>
            <option>GMT</option>
          </select>
        </div>
      </section>

      {/* SECTION: Danger Zone */}
      <section className="card border border-rose-700">
        <h2 className="text-lg font-semibold text-rose-400 mb-4">Danger Zone</h2>

        <button
          onClick={() => alert("Account deletion not implemented")}
          className="btn bg-rose-600 text-white mb-3 w-full"
        >
          Delete Account
        </button>

        <button
          onClick={logout}
          className="btn border border-slate-700 w-full"
        >
          Log out
        </button>
      </section>
    </div>
  );
}
