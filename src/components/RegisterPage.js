// ===== src/components/RegisterPage.js =====
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    dob: "",
    phone: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Password dan konfirmasi tidak sama 😅");
      return;
    }

    if (!formData.agree) {
      alert("Kamu harus setuju dengan Terms & Privacy dulu 💖");
      return;
    }

    localStorage.setItem("registeredUser", JSON.stringify(formData));
    alert("Registrasi berhasil! Sekarang login ya ✨");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-pink-100 p-6">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-8">
        <h2 className="text-2xl font-semibold text-pink-600 text-center mb-2">
          Create Account
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Join our lovely community today 💕
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg p-2.5 w-full focus:ring-2 focus:ring-pink-400 outline-none"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
          </div>

          <div className="bg-pink-50 rounded-lg p-3 text-sm text-gray-600">
            <p className="font-semibold text-pink-600 mb-1">
              Password must contain:
            </p>
            <ul className="list-disc list-inside">
              <li>At least 8 characters</li>
              <li>One lowercase letter</li>
              <li>One uppercase letter</li>
              <li>One number</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            >
              <option value="">Select gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
          </div>

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg p-2.5 w-full focus:ring-2 focus:ring-pink-400 outline-none"
            required
          />

          <label className="flex items-start space-x-2 text-gray-600 text-sm">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="mt-1 accent-pink-500"
            />
            <span>
              I agree to the{" "}
              <span className="text-pink-500 cursor-pointer hover:underline">
                Terms and Conditions
              </span>{" "}
              and{" "}
              <span className="text-pink-500 cursor-pointer hover:underline">
                Privacy Policy
              </span>
            </span>
          </label>

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2.5 rounded-lg shadow-md transition-all"
          >
            Create Account
          </button>

          <p className="text-center text-sm text-gray-500 mt-2">
            Sudah punya akun?{" "}
            <span
              className="text-pink-500 font-semibold cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Login di sini
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
