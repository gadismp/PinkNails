import React, { useState, useEffect } from "react";
import { Menu, X, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // cek login user dari localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const navLinks = ["home", "about", "services", "catalog", "contact"];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/90 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          {/* === Logo === */}
          <a
            href="#home"
            onClick={() => scrollToSection("home")}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <Heart className="h-8 w-8 text-pink-500" />
            <span
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? "text-gray-800" : "text-white"
              }`}
            >
              PinkNails
            </span>
          </a>

          {/* === Desktop Navigation === */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`font-medium capitalize relative group transition-colors ${
                  isScrolled
                    ? "text-gray-700 hover:text-pink-500"
                    : "text-white hover:text-pink-200"
                }`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* === Right Section (Login / Profile) === */}
          <div className="hidden md:flex items-center space-x-4">
            {!user ? (
              <button
                onClick={() => navigate("/login")}
                className="bg-pink-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-pink-600 transition"
              >
                Login
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <div
                  onClick={() => navigate("/profile")}
                  className="cursor-pointer flex items-center space-x-2"
                >
                  <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 font-bold text-lg">
                    {user.firstName?.charAt(0).toUpperCase() ||
                      user.email?.charAt(0).toUpperCase()}
                  </div>
                  <span
                    className={`font-medium ${
                      isScrolled ? "text-gray-800" : "text-white"
                    }`}
                  >
                    {user.firstName || "User"}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-sm text-gray-500 hover:text-pink-500 font-medium"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* === Mobile Menu Button === */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X
                className={`h-6 w-6 ${
                  isScrolled ? "text-gray-800" : "text-white"
                }`}
              />
            ) : (
              <Menu
                className={`h-6 w-6 ${
                  isScrolled ? "text-gray-800" : "text-white"
                }`}
              />
            )}
          </button>
        </nav>
      </div>

      {/* === Mobile Menu === */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg animate-fadeIn">
          <div className="flex flex-col space-y-2 p-4">
            {navLinks.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-gray-700 hover:bg-pink-50 rounded-md p-3 text-left font-medium capitalize"
              >
                {item}
              </button>
            ))}

            {/* Login / Logout for mobile */}
            {!user ? (
              <button
                onClick={() => {
                  navigate("/login");
                  setIsMenuOpen(false);
                }}
                className="text-gray-700 bg-pink-100 hover:bg-pink-200 rounded-md p-3 text-left font-semibold"
              >
                Login
              </button>
            ) : (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="text-gray-700 bg-red-100 hover:bg-red-200 rounded-md p-3 text-left font-semibold"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
