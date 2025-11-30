import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'
import { motion } from 'framer-motion'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const { login } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()

    // Call BACKEND API
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    let data = {}

    try {
      data = await res.json()
    } catch {
      setErr("Server error. Try again.")
      return
    }

    if (!data.ok) {
      setErr(data.msg || "Invalid credentials")
      return
    }

    // ⭐ LOGIN using backend user email (IMPORTANT FIX)
    await login(data.user.email, password)

    nav("/")
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl mx-4 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Left section */}
        <div
          className="rounded-xl p-8 hidden md:flex flex-col justify-center"
          style={{ background: 'linear-gradient(135deg,#071427 0%, #072a3a 100%)' }}
        >
          <h1 className="text-3xl font-bold mb-2">Career Platform</h1>
          <p className="text-slate-300 mb-6">
            Personalized guidance, curated resources and expert counsellors to help students choose the right path.
          </p>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-slate-800/40 border border-slate-700">
              <h4 className="font-semibold">Personalized paths</h4>
              <p className="text-sm text-slate-400">Matching suggestions based on interests.</p>
            </div>

            <div className="p-4 rounded-lg bg-slate-800/40 border border-slate-700">
              <h4 className="font-semibold">Verified counsellors</h4>
              <p className="text-sm text-slate-400">Talk with real industry experts.</p>
            </div>
          </div>
        </div>

        {/* Right section (Login Form) */}
        <div className="card">
          <h2 className="text-2xl font-semibold mb-3">Sign in</h2>
          <p className="text-sm text-slate-400 mb-6">Enter your email to continue</p>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="text-sm text-slate-300">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 w-full p-3 rounded-md bg-slate-900 border border-slate-700"
                placeholder="you@school.edu"
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 w-full p-3 rounded-md bg-slate-900 border border-slate-700"
                placeholder="••••••"
              />
            </label>

            {err && <p className="text-red-400 text-sm">{err}</p>}

            <div className="flex gap-3">
              <button className="btn bg-sky-600 text-white">Sign in</button>

              <button
                type="button"
                onClick={() => {
                  setEmail('student@cp.com')
                  setPassword('student')
                }}
                className="btn border border-slate-700"
              >
                Demo
              </button>
            </div>
          </form>

          <div className="mt-6 text-xs text-slate-400">
            Admin demo: <code className="bg-slate-800 px-2 py-1 rounded">admin@cp.com / admin123</code>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
