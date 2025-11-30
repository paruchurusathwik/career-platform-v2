// src/components/ChatBot.jsx
import React, { useState, useEffect, useRef } from "react";
import { FiMessageSquare, FiSend, FiX } from "react-icons/fi";
import { useAuth } from "../lib/auth";

export default function ChatBot() {
  const { user } = useAuth();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! I'm your AI Career Assistant. Ask me anything!" }
  ]);

  const endRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    if (endRef.current) {
      endRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, typing]);

  // ---------------------------------------------
  //  🔥 SMART AI (LOCAL BRAIN)
  // ---------------------------------------------
  const smartAI = (msg) => {
    msg = msg.toLowerCase();

    if (/hi|hello|hey/.test(msg)) return "Hello! How can I assist you today?";
    if (msg.includes("career")) return "Career choices depend on your strengths. Check Resources for guidance!";
    if (msg.includes("session") || msg.includes("book"))
      return "You can book a counselling session using the Scheduler on your dashboard.";
    if (msg.includes("admin"))
      return "Admin users can view analytics, bookings, pricing, FAQs, and manage counsellors.";
    if (msg.includes("pricing") || msg.includes("plan"))
      return "We offer Starter (Free), Pro, and Team plans. Visit Pricing page for the full comparison.";
    if (msg.includes("counsellor") || msg.includes("mentor"))
      return "We have experts in Software Engineering, AI/ML, Business Strategy, and more!";
    if (msg.includes("faq"))
      return "Our FAQ page contains common questions. You can also ask me anything!";

    return "I'm still learning, but I'm here to help! Try asking about career paths, counsellors, pricing, or sessions.";
  };

  // ---------------------------------------------
  //  🚀 SEND MESSAGE WITH BACKEND + SMART AI
  // ---------------------------------------------
  const sendMessage = async () => {
    if (!input.trim()) return;

    const text = input.trim();
    const userMsg = { from: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      // SEND MESSAGE TO BACKEND (MongoDB)
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.email,
          text: text
        })
      });

      const data = await res.json();

      // Backend reply OR fallback to smart AI
      const botReplyText = data?.reply || smartAI(text);

      const botReply = { from: "bot", text: botReplyText };

      setTimeout(() => {
        setMessages((prev) => [...prev, botReply]);
        setTyping(false);
      }, 700);
    } catch (err) {
      // Fallback only
      const fallback = { from: "bot", text: smartAI(text) };
      setMessages((prev) => [...prev, fallback]);
      setTyping(false);
    }
  };

  const quickReplies = [
    "How to choose a career?",
    "Tell me about counsellors",
    "What are your pricing plans?",
    "How to schedule a session?"
  ];

  return (
    <>
      {/* Floating Chat Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 bg-sky-600 hover:bg-sky-700 text-white p-4 rounded-full shadow-lg"
        >
          <FiMessageSquare size={22} />
        </button>
      )}

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-6 right-6 w-80 h-[420px] bg-slate-900 border border-slate-700 rounded-lg shadow-xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="p-4 bg-slate-800 text-white flex justify-between items-center">
            <span className="font-semibold">AI Assistant</span>
            <button onClick={() => setOpen(false)}><FiX size={20} /></button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 max-w-[75%] rounded-lg text-sm ${
                  m.from === "user"
                    ? "bg-sky-600 text-white ml-auto"
                    : "bg-slate-800 text-slate-200"
                }`}
              >
                {m.text}
              </div>
            ))}

            {typing && (
              <div className="p-2 max-w-[50%] bg-slate-800 rounded-lg text-slate-300 text-xs">
                AI is typing…
              </div>
            )}

            <div ref={endRef}></div>
          </div>

          {/* Quick Replies */}
          <div className="px-3 pb-2 flex gap-2 flex-wrap">
            {quickReplies.map((q, i) => (
              <button
                key={i}
                onClick={() => setInput(q)}
                className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700 hover:bg-slate-700"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-slate-700 flex items-center gap-2">
            <input
              className="flex-1 p-2 rounded bg-slate-800 border border-slate-700 text-white text-sm"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage} className="text-sky-400 hover:text-sky-300">
              <FiSend size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
