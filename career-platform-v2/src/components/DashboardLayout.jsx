// src/components/DashboardLayout.jsx
import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

import Home from "./Home";
import Resources from "./Resources";
import Counselors from "./CounselorList";
import Settings from "./Settings";
import Profile from "./Profile";
import Pricing from "./Pricing";
import About from "./About";
import FAQ from "./FAQ";

import ChatBot from "./ChatBot";   // ⭐ ADDED

import { Routes, Route } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex">

      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="p-6">
          <Routes>

            {/* ⭐ Loads home immediately after login */}
            <Route index element={<Home />} />

            {/* Main pages */}
            <Route path="resources" element={<Resources />} />
            <Route path="counselors" element={<Counselors />} />
            <Route path="settings" element={<Settings />} />

            {/* Extra SaaS pages */}
            <Route path="profile" element={<Profile />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="about" element={<About />} />
            <Route path="faq" element={<FAQ />} />

            {/* fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* ⭐ GLOBAL AI CHATBOT — always available */}
        <ChatBot />
      </div>
    </div>
  );
}
