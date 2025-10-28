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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 px-6 relative overflow-hidden">
      {/* Liquid glass background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-700/20 via-gray-900 to-black"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/15 via-purple-500/10 to-cyan-500/15 rounded-full blur-3xl animate-pulse opacity-60"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-l from-emerald-500/10 via-blue-500/15 to-indigo-500/10 rounded-full blur-3xl animate-bounce opacity-40" style={{animationDuration: '6s'}}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-pink-500/8 via-violet-500/12 to-blue-500/8 rounded-full blur-2xl animate-spin opacity-30" style={{animationDuration: '20s'}}></div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        {/* Liquid glass logo container */}
        <div className="mx-auto h-20 w-20 bg-gradient-to-br from-white/25 via-blue-500/10 to-white/5 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent animate-pulse rounded-2xl"></div>
          <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
        
        <div className="text-center mt-8">
          <h1 className="text-4xl font-light text-white tracking-tight">
            {step === 1 ? "Create Account" : "Verify Identity"}
          </h1>
          <p className="mt-3 text-gray-400 font-light">
            {step === 1 ? "Join our secure crypto payment platform" : "Enter the OTP sent to your WhatsApp"}
          </p>
        </div>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/8 backdrop-blur-xl py-10 px-6 shadow-2xl rounded-3xl border border-white/15 sm:px-12 relative overflow-hidden">
          {/* Liquid glass inner effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-blue-500/5 to-transparent rounded-3xl"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-bounce opacity-60" style={{animationDuration: '4s'}}></div>
          
          {step === 1 ? (
            <form onSubmit={requestOtp} className="space-y-5 relative">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300 hover:from-white/12 hover:via-blue-500/8 hover:to-white/12"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300 hover:from-white/12 hover:via-blue-500/8 hover:to-white/12"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Password</label>
                <input
                  type="password"
                  placeholder="Create a secure password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300 hover:from-white/12 hover:via-blue-500/8 hover:to-white/12"
                />
              </div>

              {/* Wallet inputs */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Wallet Addresses</label>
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
                    className="block w-full px-4 py-3 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300 hover:from-white/12 hover:via-blue-500/8 hover:to-white/12 text-sm"
                  />
                ))}
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Phone Number</label>
                <div className="flex space-x-3">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="px-3 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300"
                  >
                    <option value="+91" className="bg-gray-800">+91</option>
                    <option value="+1" className="bg-gray-800">+1</option>
                    <option value="+44" className="bg-gray-800">+44</option>
                  </select>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="flex-1 px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300 hover:from-white/12 hover:via-blue-500/8 hover:to-white/12"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-medium rounded-2xl text-black bg-gradient-to-r from-white via-gray-50 to-white hover:from-gray-50 hover:to-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                    {loading ? (
                      <svg className="h-5 w-5 text-gray-600 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg className="h-5 w-5 text-gray-600 group-hover:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    )}
                  </span>
                  {loading ? "Sending OTP..." : "Request OTP"}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={verifyOtp} className="space-y-6 relative">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide text-center">Verification Code</label>
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  required
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300 hover:from-white/12 hover:via-blue-500/8 hover:to-white/12 text-center text-2xl tracking-widest"
                  maxLength={6}
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-medium rounded-2xl text-black bg-gradient-to-r from-white via-gray-50 to-white hover:from-gray-50 hover:to-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                    {loading ? (
                      <svg className="h-5 w-5 text-gray-600 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg className="h-5 w-5 text-gray-600 group-hover:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </span>
                  {loading ? "Verifying..." : "Verify Account"}
                </button>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={resendOtp}
                  className="text-sm text-white/80 hover:text-white transition duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}