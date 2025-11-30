// src/components/Profile.jsx
import React from "react";
import { useAuth } from "../lib/auth";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="card max-w-3xl">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
          {user?.name?.slice(0,1)?.toUpperCase() || "U"}
        </div>
        <div>
          <h2 className="text-xl font-semibold">{user?.name || "User"}</h2>
          <div className="text-sm text-slate-400">{user?.email}</div>
          <div className="mt-2 text-xs">
            <span className="px-2 py-1 rounded-md bg-slate-800 text-slate-200 text-xs">{user?.role}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-slate-900/40 border border-slate-700">
          <h4 className="font-semibold">Account</h4>
          <p className="text-sm text-slate-400 mt-2">Change display name, email preferences and password (demo)</p>
          <button className="btn mt-3 border border-slate-700">Edit profile</button>
        </div>

        <div className="p-4 rounded-lg bg-slate-900/40 border border-slate-700">
          <h4 className="font-semibold">Preferences</h4>
          <p className="text-sm text-slate-400 mt-2">Notification and email preferences (demo)</p>
          <button className="btn mt-3 border border-slate-700">Manage preferences</button>
        </div>
      </div>
    </div>
  );
}
