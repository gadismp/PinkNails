// ===== src/components/LoginPage.js =====
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Kalau udah login, langsung lempar ke home
  useEffect(() => {
    const existingUser = localStorage.getItem("user");
    if (existingUser) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (!foundUser) {
      alert("Email atau password salah 😢");
      return;
    }

    onLogin(foundUser, { persist: true });
    alert(`Welcome back, ${foundUser.firstName || "user"}! 🎉`);
    navigate("/"); // balik ke katalog
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-pink-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        <h2 className="text-2xl font-semibold text-pink-600 text-center mb-2">
          Welcome Back 💖
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Login dulu sebelum lanjut belanja ya 😉
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg p-2.5 w-full focus:ring-2 focus:ring-pink-400 outline-none"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg p-2.5 w-full focus:ring-2 focus:ring-pink-400 outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2.5 rounded-lg shadow-md transition-all"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-500 mt-2">
            Belum punya akun?{" "}
            <span
              className="text-pink-500 font-semibold cursor-pointer hover:underline"
              onClick={() => navigate("/register")}
            >
              Daftar di sini
            </span>
          </p>

          <div className="flex justify-center mt-4">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-sm text-gray-600 hover:text-pink-500 transition-all"
            >
              ← Kembali ke katalog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
