import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  HiHome,
  HiBookOpen,
  HiUsers,
  HiCalendar,
  HiCreditCard,
  HiQuestionMarkCircle,
  HiInformationCircle,
  HiUser,
} from 'react-icons/hi2'

const generalItems = [
  { to: '/', label: 'Overview', icon: HiHome },
  { to: '/resources', label: 'Resources', icon: HiBookOpen },
  { to: '/counselors', label: 'Counsellors', icon: HiUsers },
  { to: '/profile', label: 'Profile', icon: HiUser },
  { to: '/settings', label: 'Settings', icon: HiCalendar },
]

const moreItems = [
  { to: '/pricing', label: 'Pricing', icon: HiCreditCard },
  { to: '/about', label: 'About', icon: HiInformationCircle },
  { to: '/faq', label: 'FAQ', icon: HiQuestionMarkCircle },
]

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 min-h-screen p-6 hidden md:flex flex-col">
      {/* Brand */}
      <div className="text-2xl font-bold mb-8">
        Career<span className="text-sky-400">Hub</span>
      </div>

      {/* GENERAL SECTION */}
      <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">General</p>
      <nav className="space-y-1 mb-6">
        {generalItems.map((it) => {
          const Icon = it.icon
          return (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{it.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* MORE SECTION */}
      <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">More</p>
      <nav className="space-y-1 mb-6">
        {moreItems.map((it) => {
          const Icon = it.icon
          return (
            <NavLink
              key={it.to}
              to={it.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{it.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Quick Actions */}
      <div className="mt-auto text-sm text-slate-400">
        <p className="mb-2">Quick actions</p>
        <button className="btn bg-sky-600 hover:bg-sky-500 text-white w-full">
          Request counsellor
        </button>
      </div>
    </aside>
  )
}
