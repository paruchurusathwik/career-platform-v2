// src/components/Resources.jsx
import React from 'react'
import ResourceCard from './ResourceCard'

const sample = [
  { 
    id: 1, 
    title: 'Software Engineer', 
    desc: 'Master algorithms, system design, APIs and scalable backend systems.',
    tag: 'Engineering'
  },
  { 
    id: 2, 
    title: 'Data Scientist', 
    desc: 'Deep learning, ML, statistics, experiments and storytelling with data.',
    tag: 'Data'
  },
  { 
    id: 3, 
    title: 'Product Manager', 
    desc: 'Vision, prioritization, user behaviour, requirement analysis & strategy.',
    tag: 'Product'
  }
]

export default function Resources() {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Career resources</h3>
        <div className="text-sm text-slate-400">{sample.length} suggestions</div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {sample.map(r => (
          <ResourceCard key={r.id} data={r} />
        ))}
      </div>
    </div>
  )
}
