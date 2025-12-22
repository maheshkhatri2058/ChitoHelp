// 
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock } from "react-icons/fi";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleSignup = async () => {
    const res = await fetch("http://localhost:4000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Signup successful! You can now login.");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-slate-200">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-6">
          Create Account
        </h2>
        <p className="text-center text-slate-500 mb-8 text-sm">
          Join us and start using your dashboard
        </p>

        {/* Name Input */}
        <div className="mb-5">
          <label className="block text-slate-600 mb-1 font-medium">Name</label>
          <div className="flex items-center border border-slate-300 rounded-xl px-3 py-2 bg-slate-50 focus-within:ring-2 focus-within:ring-blue-400">
            <FiUser className="text-slate-500 mr-2" />
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-transparent outline-none text-slate-700"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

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
          <label className="block text-slate-600 mb-1 font-medium">
            Password
          </label>
          <div className="flex items-center border border-slate-300 rounded-xl px-3 py-2 bg-slate-50 focus-within:ring-2 focus-within:ring-blue-400">
            <FiLock className="text-slate-500 mr-2" />
            <input
              type="password"
              placeholder="Create a password"
              className="w-full bg-transparent outline-none text-slate-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {/* Role Dropdown */}
        <div className="mb-6">
          <label className="block text-slate-600 mb-1 font-medium">Role</label>
          <select
            className="border border-slate-300 rounded-xl p-3 w-full bg-slate-50 text-slate-700 focus:ring-2 focus:ring-blue-400 outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="employee">Employee</option>
          </select>
        </div>

        {/* Button */}
        <button
          className="w-full bg-blue-600 text-white py-3 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
          onClick={handleSignup}
        >
          Signup
        </button>

        {/* Login Link */}
        <p className="text-center mt-5 text-slate-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
