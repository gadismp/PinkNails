// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import ProductCatalog from "./components/ProductCatalog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import CheckoutPage from "./components/CheckoutPage";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";

import "./App.css";

const HomePage = ({ isLoggedIn, onRequireLogin }) => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services userStatus="premium" />
      {/* pass login state + helper to catalog (we'll update catalog to use these) */}
      <ProductCatalog isLoggedIn={isLoggedIn} onRequireLogin={onRequireLogin} />
      <Contact />
      <Footer />
    </>
  );
};

const App = () => {
  const [user, setUser] = useState(null);

  // load session on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      console.warn("Failed to parse user from localStorage", e);
    }
  }, []);

  const isLoggedIn = !!user;

  // login: save session and update state
  // persist=true -> store in localStorage (default)
  const handleLogin = (userData, { persist = true } = {}) => {
    if (persist) {
      localStorage.setItem("user", JSON.stringify(userData));
    }
    setUser(userData);
  };

  // logout: clear session
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // register: add new user to users array in localStorage
  // autoLogin = true -> will log user in after registering
  const handleRegister = (userData, { autoLogin = false } = {}) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));
    if (autoLogin) handleLogin(userData, { persist: true });
  };

  // small helper we can pass down so child components can redirect to login
  const requireLogin = (navigate) => {
    // navigate is a useNavigate() callback from child (or you can just navigate('/login'))
    if (typeof navigate === "function") {
      navigate("/login");
    } else {
      // fallback
      window.location.href = "/login";
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage isLoggedIn={isLoggedIn} onRequireLogin={requireLogin} />} />

        {/* Login / Register: pass handlers so they can set session */}
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/register" element={<RegisterPage onRegister={handleRegister} />} />

        {/* Protected checkout route: only accessible when logged in */}
        <Route
          path="/checkout"
          element={isLoggedIn ? <CheckoutPage onLogout={handleLogout} /> : <Navigate to="/login" replace />}
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
