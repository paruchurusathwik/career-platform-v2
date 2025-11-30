import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import DashboardLayout from './components/DashboardLayout'
import AdminPanel from './components/AdminPanel'
import { useAuth } from './lib/auth'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin/*" element={<RequireAdmin><AdminPanel/></RequireAdmin>} />
      <Route path="/*" element={<RequireAuth><DashboardLayout/></RequireAuth>} />
    </Routes>
  )
}

function RequireAuth({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function RequireAdmin({ children }) {
  const { user } = useAuth()
  if (!user || user.role !== 'admin') return <Navigate to="/" replace />
  return children
}
