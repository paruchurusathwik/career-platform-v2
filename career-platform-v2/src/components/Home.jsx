import React from 'react'
import Resources from './Resources'
import CounselorList from './CounselorList'
import Scheduler from './Scheduler'
import { motion } from 'framer-motion'

export default function Home(){
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <motion.section initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} className="card">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Welcome back</h1>
              <p className="text-sm text-slate-400 mt-1">Here are recommended paths and recent resources.</p>
            </div>
            <div className="text-sm text-slate-400">Overall engagement <span className="text-white ml-1">4.8/5</span></div>
          </div>
        </motion.section>

        <Resources />
      </div>

      <aside className="space-y-6">
        <CounselorList />
        <Scheduler />
      </aside>
    </div>
  )
}
