import React from 'react'
import { motion } from 'framer-motion'

export default function Modal({ isOpen, onClose, title, children }){
  if(!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div initial={{ opacity:0 }} animate={{ opacity:0.6 }} exit={{ opacity:0 }} onClick={onClose} className="absolute inset-0 bg-black" />
      <motion.div initial={{ y:20, opacity:0 }} animate={{ y:0, opacity:1 }} className="relative z-10 w-[min(720px,95%)] bg-white text-slate-900 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <h3 className="text-xl font-semibold">{title}</h3>
          <button onClick={onClose} className="text-slate-600">✕</button>
        </div>
        <div className="mt-4">{children}</div>
      </motion.div>
    </div>
  )
}
