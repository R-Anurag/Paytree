import React from "react";
import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 px-6 relative overflow-hidden">
      {/* Sophisticated background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-700/20 via-gray-900 to-black"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-gray-500/10 to-slate-500/10 rounded-full blur-3xl"></div>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-lg relative z-10 text-center">
        {/* Professional logo container */}
        <div className="mx-auto h-24 w-24 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl mb-8">
          <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <div className="mb-12">
          <h1 className="text-5xl font-light text-white tracking-tight mb-4">
            Paytree
          </h1>
          <p className="text-xl text-gray-300 font-light mb-2">
            Secure Crypto Payment Gateway
          </p>
          <p className="text-gray-400 max-w-md mx-auto">
            Accept cryptocurrency payments across multiple networks with enterprise-grade security
          </p>
        </div>

        {/* Action buttons */}
        <div className="bg-white/5 backdrop-blur-xl py-8 px-8 shadow-2xl rounded-3xl border border-white/10 relative overflow-hidden">
          {/* Subtle inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
          
          <div className="space-y-4 relative">
            <Link href="/signup">
              <button className="group relative w-full flex justify-center py-4 px-6 border border-transparent text-lg font-medium rounded-2xl text-black bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/20 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                <span className="absolute left-0 inset-y-0 flex items-center pl-4">
                  <svg className="h-6 w-6 text-gray-600 group-hover:text-gray-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </span>
                Create Account
              </button>
            </Link>

            <Link href="/login">
              <button className="group relative w-full flex justify-center py-4 px-6 border border-white/20 text-lg font-medium rounded-2xl text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                <span className="absolute left-0 inset-y-0 flex items-center pl-4">
                  <svg className="h-6 w-6 text-white group-hover:text-gray-100 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                </span>
                Sign In
              </button>
            </Link>
          </div>
        </div>

        {/* Supported networks indicator */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 mb-3">Supported Networks</p>
          <div className="flex justify-center space-x-6 text-gray-400">
            <span className="text-xs font-medium">BSC</span>
            <span className="text-xs font-medium">ETH</span>
            <span className="text-xs font-medium">TRX</span>
            <span className="text-xs font-medium">MATIC</span>
          </div>
        </div>
      </div>
    </div>
  );
}
