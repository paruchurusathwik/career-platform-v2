// src/components/FAQ.jsx
import React, { useState } from "react"

const faqs = [
  { q: "How do I book a session?", a: "Go to Schedule, pick a date/time and confirm the booking." },
  { q: "How are counsellors verified?", a: "All counsellors are verified through a manual review process (demo)." },
  { q: "Can I upgrade my plan?", a: "Yes — choose a plan in Pricing and follow the checkout (demo)." }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Frequently asked questions</h3>
      <div className="space-y-2">
        {faqs.map((f, idx) => (
          <div key={idx} className="border border-slate-800 rounded-lg p-3">
            <button className="w-full text-left flex justify-between items-center" onClick={() => setOpenIndex(openIndex === idx ? null : idx)}>
              <span className="font-medium">{f.q}</span>
              <span className="text-slate-400">{openIndex === idx ? "−" : "+"}</span>
            </button>
            {openIndex === idx && <div className="mt-2 text-sm text-slate-400">{f.a}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
