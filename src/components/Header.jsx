import { useState, useEffect } from "react";
import { assets } from "../assets/assets.js";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Wallet, ArrowRight, Sparkles } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", to: "/home" },
    { name: "About Us", to: "/about" },
    { name: "Contact Us", to: "/contact" },
  ];

  const isActive = (to) => location.pathname === to;

  return (
    <>
   

      {/* ── Main header ── */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-gray-100/80 border-b border-gray-100"
            : "bg-white/70 backdrop-blur-md border-b border-gray-100"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link to="/home" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-md shadow-purple-200 group-hover:shadow-purple-300 group-hover:scale-105 transition-all duration-200">
                <Wallet size={16} className="text-white" />
              </div>
              <span className="text-base font-extrabold text-gray-900 tracking-tight">
                Money<span className="text-purple-600">Manager</span>
              </span>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    isActive(link.to)
                      ? "text-purple-700 bg-purple-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {link.name}
                  {isActive(link.to) && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-500" />
                  )}
                </Link>
              ))}
            </nav>

            {/* ── Desktop Actions ── */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-600 hover:text-purple-700 px-3 py-2 rounded-xl hover:bg-purple-50 transition-all duration-200"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md shadow-purple-200 hover:shadow-purple-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Get Started <ArrowRight size={14} />
              </Link>
            </div>

            {/* ── Mobile: Login + Hamburger ── */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-600 hover:text-purple-700 px-3 py-1.5 rounded-lg hover:bg-purple-50 transition-all duration-200"
              >
                Login
              </Link>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-gray-100 px-4 py-4">
            <nav className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive(link.to)
                      ? "text-purple-700 bg-purple-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {isActive(link.to) && (
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                  )}
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-gray-100">
              <Link
                to="/signup"
                className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold px-5 py-3 rounded-xl shadow-md shadow-purple-200 transition-all duration-200"
              >
                Get Started Free <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;