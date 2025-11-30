import React, { useState } from "react";
import { useAuth } from "../lib/auth";
import Modal from "./Modal";
import { motion } from "framer-motion";

export default function Pricing() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState("payment"); // payment → processing → success
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [method, setMethod] = useState("UPI");

  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: "Free",
      features: ["Basic access", "Limited resources", "1 session / month"],
    },
    {
      id: "pro",
      name: "Pro",
      price: "₹499/mo",
      features: ["Unlimited resources", "5 sessions / month", "Priority support"],
    },
    {
      id: "team",
      name: "Team",
      price: "₹1499/mo",
      features: ["All Pro features", "Team dashboard", "Unlimited sessions"],
    },
  ];

  const choose = (plan) => {
    setSelectedPlan(plan);
    setStage("payment");
    setOpen(true);
  };

  const startPayment = () => {
    setStage("processing");

    // Fake payment processing
    setTimeout(() => {
      setStage("success");
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <h1 className="text-3xl font-bold mb-4">Plans & Pricing</h1>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div
            key={p.id}
            className="card p-6 border border-slate-700 hover:border-sky-500 hover:shadow-xl transition"
          >
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="text-sky-400 text-2xl font-semibold mt-2">{p.price}</p>

            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {p.features.map((f, i) => (
                <li key={i}>• {f}</li>
              ))}
            </ul>

            <button
              onClick={() => choose(p)}
              className="btn bg-sky-600 text-white mt-6 w-full"
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>

      {/* RAZORPAY STYLE PAYMENT MODAL */}
      <Modal isOpen={open} title="" onClose={() => setOpen(false)}>
        {stage === "payment" && selectedPlan && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white text-slate-900 rounded-xl p-6 shadow-lg max-w-lg w-full"
          >
            <h2 className="text-xl font-bold mb-1">
              Pay for {selectedPlan.name}
            </h2>
            <p className="text-slate-500 mb-5">
              Secure Razorpay-style checkout
            </p>

            {/* Email */}
            <div className="mb-4">
              <label className="text-sm text-slate-700">Email</label>
              <input
                disabled
                value={user.email}
                className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300"
              />
            </div>

            {/* Payment Method */}
            <div className="mb-4">
              <label className="text-sm text-slate-700">Payment Method</label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300"
              >
                <option>UPI</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
                <option>Net Banking</option>
                <option>Wallet</option>
              </select>
            </div>

            {/* DYNAMIC PAYMENT UI */}
            {method === "UPI" && (
              <div className="mb-4">
                <label className="text-sm text-slate-700">UPI ID</label>
                <input
                  placeholder="yourname@upi"
                  className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300"
                />
              </div>
            )}

            {["Credit Card", "Debit Card"].includes(method) && (
              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-sm text-slate-700">Card Number</label>
                  <input
                    placeholder="xxxx xxxx xxxx xxxx"
                    className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300"
                  />
                </div>

                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-sm text-slate-700">Expiry</label>
                    <input
                      placeholder="MM/YY"
                      className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300"
                    />
                  </div>

                  <div className="flex-1">
                    <label className="text-sm text-slate-700">CVV</label>
                    <input
                      placeholder="***"
                      type="password"
                      className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300"
                    />
                  </div>
                </div>
              </div>
            )}

            {method === "Net Banking" && (
              <div className="mb-4">
                <label className="text-sm text-slate-700">Select Bank</label>
                <select className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300">
                  <option>SBI</option>
                  <option>HDFC</option>
                  <option>ICICI</option>
                  <option>AXIS</option>
                </select>
              </div>
            )}

            {method === "Wallet" && (
              <div className="mb-4">
                <label className="text-sm text-slate-700">Choose Wallet</label>
                <select className="w-full p-3 mt-1 rounded bg-slate-100 border border-slate-300">
                  <option>PhonePe</option>
                  <option>Paytm</option>
                  <option>Amazon Pay</option>
                </select>
              </div>
            )}

            <button
              onClick={startPayment}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold mt-3"
            >
              Pay Now
            </button>
          </motion.div>
        )}

        {/* PROCESSING SCREEN */}
        {stage === "processing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white text-center p-10 rounded-xl shadow-lg"
          >
            <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-lg font-medium">Processing Payment…</p>
            <p className="text-slate-500 text-sm mt-1">
              Do not close this window
            </p>
          </motion.div>
        )}

        {/* SUCCESS SCREEN */}
        {stage === "success" && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white text-center p-10 rounded-xl shadow-lg"
          >
            <div className="text-green-500 text-6xl mb-3">✓</div>
            <h2 className="text-xl font-bold mb-1">Payment Successful</h2>
            <p className="text-slate-600 mb-4">Your plan is now active</p>

            <button
              onClick={() => setOpen(false)}
              className="btn bg-sky-600 text-white w-full"
            >
              Continue
            </button>
          </motion.div>
        )}
      </Modal>
    </div>
  );
}
