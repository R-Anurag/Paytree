"use client";
import React, { useState } from "react";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [signupStep, setSignupStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [walletNetwork, setWalletNetwork] = useState("TRX");
  const [walletAddress, setWalletAddress] = useState("");
  
  // Step 2: Business Info
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  
  // Step 3: Tylt Integration
  const [tyltApiKey, setTyltApiKey] = useState("");
  const [tyltApiSecret, setTyltApiSecret] = useState("");

  const api = process.env.NEXT_PUBLIC_API_BASE_URL;

  const requestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${api}/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, phone: countryCode + phone }),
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
        alert("Step 1 completed!");
        setSignupStep(data.user.signupStep);
        setStep(3); // Go to business info step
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

  const submitBusinessInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${api}/auth/business-info`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ businessName, businessType, address, city, state, pincode, gstNumber }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Business info saved!");
        setStep(4);
      } else alert(data.message);
    } catch {
      alert("Error saving business info");
    } finally {
      setLoading(false);
    }
  };

  const submitTyltIntegration = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${api}/auth/tylt-integration`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ tyltApiKey, tyltApiSecret, walletNetwork, walletAddress }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Signup completed! Welcome to PayTree.");
        window.location.href = "/home";
      } else alert(data.message);
    } catch {
      alert("Error completing signup");
    } finally {
      setLoading(false);
    }
  };

  const skipToStep2 = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${api}/auth/create-test`, {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        alert("Test account created!");
        setStep(3); // Jump to business info
      } else alert(data.message);
    } catch {
      alert("Error creating test account");
    } finally {
      setLoading(false);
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
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-center items-center space-x-4">
              {[1, 2, 3, 4].map((stepNum) => (
                <div key={stepNum} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                    step === stepNum 
                      ? 'bg-blue-500 text-white ring-2 ring-blue-300 ring-offset-2 ring-offset-transparent' 
                      : step > stepNum
                      ? 'bg-white text-black'
                      : 'bg-white/20 text-white/60 border border-white/30'
                  }`}>
                    {stepNum}
                  </div>
                  {stepNum < 4 && (
                    <div className={`w-12 h-0.5 mx-2 transition-all duration-300 ${
                      step > stepNum ? 'bg-white' : 'bg-white/20'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 text-xs max-w-sm mx-auto">
              {['Account', 'Verify', 'Business', 'Wallet'].map((label, index) => (
                <span key={label} className={`transition-all duration-300 ${
                  step === index + 1 
                    ? 'text-blue-400 font-medium' 
                    : step > index + 1
                    ? 'text-white/80'
                    : 'text-white/60'
                }`}>
                  {label}
                </span>
              ))}
            </div>
            
            {/* Progress percentage */}
            <div className="mt-4 text-center">
              <span className="text-sm text-blue-400 font-medium">
                Step {step} of 4 ({Math.round((step / 4) * 100)}% complete)
              </span>
            </div>
          </div>
          
          <h1 className="text-4xl font-light text-white tracking-tight">
            {step === 1 ? "Create Account" : step === 2 ? "Verify Identity" : step === 3 ? "Business Information" : "Tylt Integration"}
          </h1>
          <p className="mt-3 text-gray-400 font-light">
            {step === 1 ? "Join our secure crypto payment platform" : 
             step === 2 ? "Enter the OTP sent to your WhatsApp" :
             step === 3 ? "Tell us about your business" :
             "Connect your Tylt wallet"}
          </p>
        </div>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/8 backdrop-blur-xl py-10 px-6 shadow-2xl rounded-3xl border border-white/15 sm:px-12 relative overflow-hidden">
          {/* Liquid glass inner effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-blue-500/5 to-transparent rounded-3xl"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-bounce opacity-60" style={{animationDuration: '4s'}}></div>
          
          const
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

              {/* Wallet input */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Wallet Information</label>
                <div className="space-y-3">
                  <select
                    value={walletNetwork}
                    onChange={(e) => setWalletNetwork(e.target.value)}
                    className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300"
                  >
                    <option value="TRX" className="bg-gray-800">TRX (Tron)</option>
                    <option value="BSC" className="bg-gray-800">BSC (Binance Smart Chain)</option>
                    <option value="ETH" className="bg-gray-800">ETH (Ethereum)</option>
                    <option value="MATIC" className="bg-gray-800">MATIC (Polygon)</option>
                  </select>
                  <input
                    type="text"
                    placeholder={`Enter your ${walletNetwork} wallet address`}
                    required
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300 hover:from-white/12 hover:via-blue-500/8 hover:to-white/12"
                  />
                </div>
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
              
              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={skipToStep2}
                  disabled={loading}
                  className="text-sm text-white/60 hover:text-white/80 transition duration-200 underline"
                >
                  Skip to Step 2 (Test Account)
                </button>
              </div>
            </form>
          ) : step === 2 ? (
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
          ) : step === 3 ? (
            <form onSubmit={submitBusinessInfo} className="space-y-5 relative">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Business Name</label>
                <input
                  type="text"
                  placeholder="Enter your business name"
                  required
                  value={businessName}
                  onChange={e => setBusinessName(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/20 transition-all duration-300"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Business Type</label>
                <select
                  value={businessType}
                  onChange={e => setBusinessType(e.target.value)}
                  required
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                  <option value="" className="bg-gray-800">Select business type</option>
                  <option value="E-commerce" className="bg-gray-800">E-commerce</option>
                  <option value="Services" className="bg-gray-800">Services</option>
                  <option value="Retail" className="bg-gray-800">Retail</option>
                  <option value="Other" className="bg-gray-800">Other</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Address</label>
                <input
                  type="text"
                  placeholder="Business address"
                  required
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
              </div>
              <div className="flex space-x-3">
                <input
                  type="text"
                  placeholder="City"
                  required
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="flex-1 px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <input
                  type="text"
                  placeholder="State"
                  required
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="flex-1 px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <input
                  type="text"
                  placeholder="Pincode"
                  required
                  value={pincode}
                  onChange={e => setPincode(e.target.value)}
                  className="w-32 px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">GST Number (Optional)</label>
                <input
                  type="text"
                  placeholder="GST Number"
                  value={gstNumber}
                  onChange={e => setGstNumber(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-white via-gray-50 to-white text-black rounded-2xl font-medium disabled:opacity-50"
              >
                {loading ? "Saving..." : "Continue to Tylt Integration"}
              </button>
            </form>
          ) : (
            <form onSubmit={submitTyltIntegration} className="space-y-5 relative">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Tylt API Key</label>
                <input
                  type="text"
                  placeholder="Enter your Tylt API key"
                  required
                  value={tyltApiKey}
                  onChange={e => setTyltApiKey(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Tylt API Secret</label>
                <input
                  type="password"
                  placeholder="Enter your Tylt API secret"
                  required
                  value={tyltApiSecret}
                  onChange={e => setTyltApiSecret(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-300 tracking-wide">Wallet Information</label>
                <select
                  value={walletNetwork}
                  onChange={e => setWalletNetwork(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                  <option value="TRX" className="bg-gray-800">TRX (Tron)</option>
                  <option value="BSC" className="bg-gray-800">BSC (Binance Smart Chain)</option>
                  <option value="ETH" className="bg-gray-800">ETH (Ethereum)</option>
                  <option value="MATIC" className="bg-gray-800">MATIC (Polygon)</option>
                </select>
                <input
                  type="text"
                  placeholder={`Enter your ${walletNetwork} wallet address`}
                  required
                  value={walletAddress}
                  onChange={e => setWalletAddress(e.target.value)}
                  className="block w-full px-4 py-4 bg-gradient-to-r from-white/8 via-blue-500/5 to-white/8 backdrop-blur-sm border border-white/15 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-white via-gray-50 to-white text-black rounded-2xl font-medium disabled:opacity-50"
              >
                {loading ? "Completing Signup..." : "Complete Signup"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
