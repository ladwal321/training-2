// src/components/Login/Login.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom"; 
import GymLogo from "../../assets/SL-Gym-Logo.png";

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-black/90 backdrop-blur-md">
      <div className="w-full max-w-md p-8 bg-black/70 backdrop-blur-sm rounded-xl shadow-lg border border-orange-500/30">
        <div className="flex items-center justify-center mb-6">
          <img src={GymLogo} alt="SL Gym" className="w-12 h-12 mr-2" />
          <h1 className="text-2xl font-bold text-white">SL Gym</h1>
        </div>

        <h2 className="text-xl font-semibold mb-4 text-white">
          {isRegister ? "Register" : "Login"}
        </h2>

        <form className="flex flex-col gap-4">
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              className="p-2 rounded border border-gray-600 bg-gray-200/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="p-2 rounded border border-gray-600 bg-gray-200/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 rounded border border-gray-600 bg-gray-200/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />

          {!isRegister && (
            <p className="text-sm text-right text-orange-400 cursor-pointer hover:underline">
              Forgot Password?
            </p>
          )}

          <button
            type="submit"
            className="bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition font-semibold"
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {/* Toggle Register/Login */}
        <p className="mt-4 text-center text-gray-300">
          {isRegister ? "Already a member?" : "New member?"}{" "}
          <span
            className="text-orange-400 cursor-pointer hover:underline font-semibold"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>

        {/* Back to Home Button */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-block bg-black/70 text-white font-semibold px-6 py-2 rounded-lg hover:bg-black/90 transition"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
