import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const res = await fetch("http://localhost:4000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("userId", data.user_id);
    localStorage.setItem("name", data.name);


    if (data.role === "admin") navigate("/admin");
    else if (data.role === "employee") navigate("/employee");
    else navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-slate-200">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-6">
          Welcome Back
        </h2>
        <p className="text-center text-slate-500 mb-8 text-sm">
          Login to continue to your dashboard
        </p>

        {/* Email Input */}
        <div className="mb-5">
          <label className="block text-slate-600 mb-1 font-medium">Email</label>
          <div className="flex items-center border border-slate-300 rounded-xl px-3 py-2 bg-slate-50 focus-within:ring-2 focus-within:ring-blue-400">
            <FiMail className="text-slate-500 mr-2" />
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full bg-transparent outline-none text-slate-700"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Password Input */}
        <div className="mb-6">
          <label className="block text-slate-600 mb-1 font-medium">Password</label>
          <div className="flex items-center border border-slate-300 rounded-xl px-3 py-2 bg-slate-50 focus-within:ring-2 focus-within:ring-blue-400">
            <FiLock className="text-slate-500 mr-2" />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-transparent outline-none text-slate-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
        >
          Login
        </button>

        {/* Signup Link */}
        <p className="text-center mt-5 text-slate-600">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

