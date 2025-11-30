import React, { useState } from 'react'
import Modal from './Modal'
import { motion } from 'framer-motion'

export default function ResourceCard({ data }){
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.article whileHover={{ scale:1.02 }} className="p-4 rounded-xl border border-slate-700 bg-slate-800/40 cursor-pointer" onClick={()=>setOpen(true)}>
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-semibold">{data.title}</h4>
            <p className="text-sm text-slate-400 mt-1">{data.desc}</p>
          </div>
          <div className="text-xs text-slate-300">{data.tag}</div>
        </div>
      </motion.article>

      <Modal isOpen={open} onClose={()=>setOpen(false)} title={data.title}>
        <p className="text-slate-800">{data.desc}</p>
        <div className="mt-4">
          <h5 className="font-medium">Skills</h5>
          <ul className="list-disc ml-5 text-sm text-slate-600 mt-2">
            <li>Skill 1</li>
            <li>Skill 2</li>
            <li>Skill 3</li>
          </ul>
        </div>
      </Modal>
    </>
  )
}
