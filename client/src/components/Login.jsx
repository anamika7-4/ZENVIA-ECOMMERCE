


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const API_URL = "http://localhost:5000/api/auth";

const Login = () => {
  const navigate = useNavigate();
  const { syncCart } = useCart();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (isRegister && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (isRegister && password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isRegister
        ? `${API_URL}/register`
        : `${API_URL}/login`;

      const payload = isRegister
        ? { name: name.trim(), email: email.trim(), password }
        : { email: email.trim(), password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (isRegister) {
        setSuccess("Registration successful! Please log in.");
        setIsRegister(false);
        setName("");
        setPassword("");
        setConfirmPassword("");
        return;
      }

      // sessionStorage.setItem("token", data.token);
      // sessionStorage.setItem("user", JSON.stringify(data.user));

      // setSuccess("Login successful!");
      // navigate("/");

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("user", JSON.stringify(data.user));

      await syncCart();

      setSuccess("Login successful!");

      navigate("/");
    } catch (err) {
      console.error("Login/Register error:", err);
      setError(
        err.message || "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen bg-[#f8f7f2] flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT IMAGE SECTION */}
        <div className="relative hidden md:block min-h-[650px]">

          <img
            src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1000&q=80"
            alt="ZENVIA beauty products"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#193c28]/90 via-[#193c28]/20 to-transparent"></div>

          <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">

            <p className="text-sm tracking-[5px] font-medium text-[#e5e8d9]">
              BEAUTY • CARE • CONFIDENCE
            </p>

            <h1 className="text-5xl font-bold tracking-widest mt-5">
              ZENVIA
            </h1>

            <div className="w-16 h-1 bg-[#d5c49a] mt-5 rounded-full"></div>

            <h2 className="text-3xl font-semibold mt-6 leading-snug">
              Glow Naturally,
              <br />
              In and Out.
            </h2>

            <p className="text-gray-200 mt-4 leading-7 text-sm max-w-sm">
              Discover the beauty of self-care with our skincare,
              haircare, bodycare and fragrance essentials.
            </p>

          </div>
        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 md:px-10">

          <div className="w-full max-w-md">

            {/* BRAND */}
            <div className="text-center mb-9">

              <h1 className="text-3xl font-bold tracking-[4px] text-[#315c40]">
                ZENVIA
              </h1>

              <p className="text-xs tracking-[3px] text-[#9a866d] mt-2">
                GLOW NATURALLY
              </p>

            </div>

            {/* TITLE */}
            <h2 className="text-3xl font-semibold text-[#294b35]">
              {isRegister ? "Create Account" : "Welcome Back"}
            </h2>

            <p className="text-gray-500 mt-3 text-sm leading-6">
              {isRegister
                ? "Join ZENVIA and discover your everyday beauty essentials."
                : "Sign in to continue your beauty and self-care journey."}
            </p>

            {/* ERROR MESSAGE */}
            {error && (
              <div
                role="alert"
                className="mt-5 bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-sm"
              >
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}
            {success && (
              <div
                role="status"
                className="mt-5 bg-green-50 border border-green-200 text-green-800 p-3 rounded-xl text-sm"
              >
                {success}
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              {/* NAME */}
              {isRegister && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-[#dedfd6] bg-[#fcfcfa] outline-none focus:border-[#52795a] focus:ring-2 focus:ring-[#e5eee4] transition"
                  />
                </div>
              )}

              {/* EMAIL */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-[#dedfd6] bg-[#fcfcfa] outline-none focus:border-[#52795a] focus:ring-2 focus:ring-[#e5eee4] transition"
                />
              </div>

              {/* PASSWORD */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>

                <div className="flex items-center border border-[#dedfd6] bg-[#fcfcfa] rounded-xl focus-within:border-[#52795a] focus-within:ring-2 focus-within:ring-[#e5eee4] transition">

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete={
                      isRegister ? "new-password" : "current-password"
                    }
                    required
                    className="flex-1 min-w-0 px-4 py-3.5 bg-transparent outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="px-4 text-sm font-semibold text-[#456b4c] hover:text-[#294b35]"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              {isRegister && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirm Password
                  </label>

                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-[#dedfd6] bg-[#fcfcfa] outline-none focus:border-[#52795a] focus:ring-2 focus:ring-[#e5eee4] transition"
                  />
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#315c40] text-white py-3.5 rounded-xl font-semibold tracking-wide hover:bg-[#244831] transition duration-300 shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                    ? "CREATE ACCOUNT"
                    : "SIGN IN"}
              </button>

            </form>

            {/* SWITCH LOGIN / REGISTER */}
            <div className="mt-7 text-center">

              <p className="text-sm text-gray-500">
                {isRegister
                  ? "Already have an account?"
                  : "Don't have an account?"}

                <button
                  type="button"
                  onClick={switchMode}
                  className="ml-2 font-bold text-[#315c40] hover:underline"
                >
                  {isRegister ? "Sign In" : "Create Account"}
                </button>
              </p>

            </div>

            {/* BACK HOME */}
            <button
              type="button"
              onClick={() => navigate("/")}
              className="mt-7 w-full text-center text-sm font-medium text-gray-500 hover:text-[#315c40] transition"
            >
              ← Back to Home
            </button>

            <p className="text-center text-xs text-gray-400 mt-9">
              © 2026 ZENVIA. All Rights Reserved.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
