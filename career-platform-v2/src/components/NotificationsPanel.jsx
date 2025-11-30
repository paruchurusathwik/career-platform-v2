// src/components/NotificationsPanel.jsx
import React from "react"
import { useNotifications } from "../lib/notifications.jsx"
import { FiX, FiCheckCircle, FiBell } from "react-icons/fi"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"

dayjs.extend(relativeTime)

export default function NotificationsPanel({ onClose }) {
  const { messages, markAsRead, clearAll } = useNotifications()

  return (
    <div className="w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-4 z-50">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-white text-sm">Notifications</h3>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition"
        >
          <FiX size={18} />
        </button>
      </div>

      {/* If no notifications */}
      {messages.length === 0 && (
        <div className="flex flex-col items-center py-8 text-slate-500 text-sm">
          <FiBell className="w-8 h-8 mb-2 opacity-50" />
          No notifications yet
        </div>
      )}

      {/* List */}
      {messages.length > 0 && (
        <div className="max-h-64 overflow-y-auto custom-scroll pr-1 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3 rounded-lg border ${
                msg.read
                  ? "border-slate-800 bg-slate-800/40"
                  : "border-sky-700 bg-sky-900/30"
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <h4 className="font-medium text-white text-sm">{msg.title}</h4>
                {!msg.read && (
                  <button
                    onClick={() => markAsRead(msg.id)}
                    className="text-sky-400 hover:text-sky-300 text-xs flex items-center gap-1"
                  >
                    <FiCheckCircle />
                    Mark read
                  </button>
                )}
              </div>

              {/* Message content */}
              <p className="text-xs text-slate-300">{msg.message}</p>

              <div className="mt-2 text-[10px] text-slate-500">
                {dayjs(msg.time).fromNow()}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer Actions */}
      {messages.length > 0 && (
        <div className="mt-4 flex justify-between items-center">
          <button
            onClick={clearAll}
            className="text-xs text-slate-400 hover:text-rose-400"
          >
            Clear all
          </button>
          <button
            onClick={onClose}
            className="text-xs px-2 py-1 bg-slate-800 rounded hover:bg-slate-700 text-slate-300"
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
