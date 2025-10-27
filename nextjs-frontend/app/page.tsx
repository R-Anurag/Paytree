import React from "react";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-blue-300 text-center">
      <h1 className="text-4xl font-bold mb-8 text-blue-900">Welcome to Our Platform</h1>
      
      <div className="flex gap-6">
        <a href="/signup">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl text-xl font-semibold shadow-lg hover:bg-blue-700 transition-all">
            Signup
          </button>
        </a>

        <a href="/login">
          <button className="bg-blue-500 text-white px-8 py-4 rounded-2xl text-xl font-semibold shadow-lg hover:bg-blue-600 transition-all">
            Login
          </button>
        </a>
      </div>
    </div>
  );
}
