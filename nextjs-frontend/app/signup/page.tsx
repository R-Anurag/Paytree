"use client";
import React, { useState } from "react";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [tyltWallets, setTyltWallets] = useState({
    TRX: "",
    BSC: "",
    ETH: "",
    MATIC: "",
  });

  const api = process.env.NEXT_PUBLIC_API_BASE_URL;

  const requestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const wallets = Object.entries(tyltWallets).map(([network, address]) => ({ network, address }));
      const res = await fetch(`${api}/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone: countryCode + phone, tyltWallets: wallets }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("OTP sent to WhatsApp!");
        setStep(2);
      } else alert(data.message);
    } catch {
      alert("Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${api}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: countryCode + phone, otp }),
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        alert("Signup successful!");
        localStorage.setItem("token", data.token);
        window.location.href = "/home";
      } else alert(data.message);
    } catch {
      alert("Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    try {
      const res = await fetch(`${api}/auth/resend-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: countryCode + phone }),
      });
      const data = await res.json();
      alert(data.message);
    } catch {
      alert("Error resending OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">
        {step === 1 ? (
          <form onSubmit={requestOtp} className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Sign Up</h2>

            <input type="text" placeholder="Full Name" required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 border rounded-lg" />
            <input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 border rounded-lg" />
            <input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 border rounded-lg" />

            {/* Wallet inputs */}
            {["TRX", "BSC", "ETH", "MATIC"].map((network) => (
              <input
                key={network}
                type="text"
                placeholder={`${network} Wallet Address`}
                required
                value={tyltWallets[network as keyof typeof tyltWallets]}
                onChange={(e) =>
                  setTyltWallets((prev) => ({ ...prev, [network]: e.target.value }))
                }
                className="w-full px-4 py-3 border rounded-lg"
              />
            ))}

            {/* Phone */}
            <div className="flex space-x-2">
              <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} className="px-3 py-3 border rounded-lg bg-white">
                <option value="+91">India (+91)</option>
                <option value="+1">USA (+1)</option>
                <option value="+44">UK (+44)</option>
              </select>
              <input
                type="tel"
                placeholder="Phone Number"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="flex-1 px-4 py-3 border rounded-lg"
              />
            </div>

            <button disabled={loading} className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold">
              {loading ? "Sending OTP..." : "Request OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="space-y-6">
            <h2 className="text-3xl font-bold text-center">Verify OTP</h2>
            <input
              type="text"
              placeholder="6-digit OTP"
              required
              value={otp}
              onChange={e => setOtp(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg text-center"
            />
            <button disabled={loading} className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold">
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button type="button" onClick={resendOtp} className="w-full mt-2 text-indigo-600 underline">
              Resend OTP
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
