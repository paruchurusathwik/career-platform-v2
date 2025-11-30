// src/components/Scheduler.jsx
import React, { useState } from 'react'
import dayjs from 'dayjs'
import Modal from './Modal'
import { useAuth } from '../lib/auth'
import { useNotifications } from '../lib/notifications'

export default function Scheduler() {
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'))
  const [time, setTime] = useState('10:00')
  const [open, setOpen] = useState(false)
  const [bookings, setBookings] = useState([])

  const { user } = useAuth()                    // ⭐ Required to send userId
  const { addNotification } = useNotifications()

  const request = (e) => {
    e.preventDefault()
    setOpen(true)
  }

  // ⭐ SEND BOOKING TO REAL MONGODB BACKEND
  const confirm = async () => {
    const res = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: user.email,
        date,
        time
      })
    })

    const data = await res.json()

    if (!data.ok) {
      alert("Booking failed: " + data.msg)
      return
    }

    // Add to state
    const next = [data.booking, ...bookings]
    setBookings(next)

    // ⭐ Add a notification
    addNotification(
      "Booking requested",
      `Your counselling session for ${date} at ${time} has been requested.`
    )

    setOpen(false)
    alert("Booking saved in MongoDB!")
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Schedule session</h3>

      <form onSubmit={request} className="space-y-3">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 bg-slate-900 border rounded"
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full p-2 bg-slate-900 border rounded"
        />

        <button className="btn bg-sky-600 text-white w-full">
          Request session
        </button>
      </form>

      <div className="mt-4">
        <h4 className="text-sm text-slate-400">Your requests</h4>
        <ul className="mt-2 text-sm text-slate-300 space-y-2">
          {bookings.map((b) => (
            <li key={b._id}>
              {b.date} at {b.time} — 
              <span className="text-sky-400 ml-1">{b.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Confirm booking">
        <p>
          Confirm booking for <strong>{date}</strong> at <strong>{time}</strong>?
        </p>

        <div className="mt-4 flex gap-3">
          <button onClick={confirm} className="btn bg-sky-600 text-white">
            Confirm
          </button>
          <button onClick={() => setOpen(false)} className="btn border">
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  )
}
