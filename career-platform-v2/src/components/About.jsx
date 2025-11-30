// src/components/About.jsx
import React from "react";

export default function About() {
  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-semibold">About Us</h2>
        <p className="text-sm text-slate-400 mt-2">We help students discover career paths, connect with counsellors and make confident decisions.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h4 className="font-semibold">Our Mission</h4>
          <p className="text-sm text-slate-400 mt-2">Deliver accessible career guidance for every student.</p>
        </div>
        <div className="card">
          <h4 className="font-semibold">Our Vision</h4>
          <p className="text-sm text-slate-400 mt-2">Empower learners with mentorship and real-world opportunities.</p>
        </div>
        <div className="card">
          <h4 className="font-semibold">Why Choose Us</h4>
          <p className="text-sm text-slate-400 mt-2">Curated experts, practical resources, and long-term growth focus.</p>
        </div>
      </div>
    </div>
  );
}
