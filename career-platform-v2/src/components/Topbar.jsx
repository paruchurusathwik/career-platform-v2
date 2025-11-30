// src/components/Topbar.jsx
import React, { useState, useRef, useEffect } from 'react'
import { useAuth } from '../lib/auth'
import { useNavigate } from 'react-router-dom'
import { FiSearch, FiBell } from 'react-icons/fi'
import ThemeToggle from './ThemeToggle'
import NotificationsPanel from './NotificationsPanel'
import { useNotifications } from '../lib/notifications.jsx'   // ⭐ FIXED IMPORT

export default function Topbar() {
  const { user, logout } = useAuth()
  const nav = useNavigate()

  // ⭐ FIXED: use messages instead of items
  const { messages } = useNotifications()

  const [open, setOpen] = useState(false)
  const panelRef = useRef()

  useEffect(() => {
    function onDoc(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', onDoc)
    return () => document.removeEventListener('click', onDoc)
  }, [])

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-gradient-to-b from-slate-900/60 to-transparent">
      {/* Left: Search Bar */}
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <FiSearch className="absolute left-3 top-3 text-slate-400" />
          <input
            placeholder="Search careers, resources..."
            className="pl-10 pr-4 py-2 rounded-md bg-slate-800 border border-slate-700 w-80 text-sm"
          />
        </div>
      </div>

      {/* Right: Theme, Notifications, Profile */}
      <div className="flex items-center gap-4 relative">
        <ThemeToggle />

        {/* Notification Bell */}
        <div className="relative" ref={panelRef}>
          <button
            onClick={(e) => { e.stopPropagation(); setOpen((o) => !o) }}
            className="p-2 rounded-md hover:bg-slate-800 relative"
          >
            <FiBell />

            {/* ⭐ FIXED badge */}
            {messages?.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] rounded-full px-1">
                {messages.length}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {open && (
            <div className="absolute right-0 mt-2 z-50">
              <NotificationsPanel onClose={() => setOpen(false)} />
            </div>
          )}
        </div>

        {/* Welcome text */}
        <div className="text-sm text-slate-400 hidden sm:block">
          Welcome, <span className="text-white ml-1">{user?.name}</span>
        </div>

        {/* Profile + Logout buttons */}
        <div className="flex items-center gap-2">
          <button onClick={() => nav('/profile')} className="px-3 py-2 rounded-md border border-slate-700">
            Profile
          </button>
          <button
            onClick={() => { logout(); nav('/login') }}
            className="px-3 py-2 rounded-md border border-slate-700"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  )
}
