import React from 'react'

const list = [
  { 
    id: 1, 
    name: 'Mr. Sathwik', 
    role: 'Software Engineering • Career Guidance', 
    rating: 4.9 
  },
  { 
    id: 2, 
    name: 'Mr. Keshava Rao', 
    role: 'Leadership • Business Strategy • Admissions', 
    rating: 4.8 
  },
  { 
    id: 3, 
    name: 'Mr. Dhyana Sathwik', 
    role: 'AI/ML Specialist • Data Science Mentor', 
    rating: 4.7 
  }
]

export default function CounselorList(){
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Top Counsellors</h3>

      <div className="space-y-3">
        {list.map(c => (
          <div 
            key={c.id} 
            className="flex items-center justify-between p-3 rounded-lg border border-slate-800 hover:border-sky-500 transition"
          >
            <div>
              <div className="font-medium text-white">{c.name}</div>
              <div className="text-xs text-slate-400">{c.role}</div>
            </div>

            <div className="text-sm text-amber-400">{c.rating} ★</div>
          </div>
        ))}
      </div>
    </div>
  )
}
