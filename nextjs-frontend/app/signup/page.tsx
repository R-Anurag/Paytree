"use client";

import React, { useState } from "react";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const requestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("OTP sent to your WhatsApp!");
        setStep(2);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp }),
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        alert("Signup successful!");
        window.location.href = "/home";
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        {step === 1 ? (
          <form onSubmit={requestOtp} className="space-y-4">
            <h2 className="text-2xl font-bold text-center">Signup</h2>
            <input type="text" placeholder="Name" required value={name} onChange={e => setName(e.target.value)} className="input" />
            <input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} className="input" />
            <input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} className="input" />
            <input type="tel" placeholder="Phone (with country code)" required value={phone} onChange={e => setPhone(e.target.value)} className="input" />
            <button disabled={loading} className="btn">{loading ? "Sending OTP..." : "Request OTP"}</button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="space-y-4">
            <h2 className="text-2xl font-bold text-center">Enter OTP</h2>
            <input type="text" placeholder="6-digit OTP" required value={otp} onChange={e => setOtp(e.target.value)} className="input" />
            <button disabled={loading} className="btn">{loading ? "Verifying..." : "Verify OTP"}</button>
          </form>
        )}
      </div>
    </div>
  );
}
