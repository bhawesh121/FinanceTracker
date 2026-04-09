import { useState, useRef, useEffect, useContext } from "react";
import { LogOut, Menu, X, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import Sidebar from "./Sidebar.jsx";

const Menubar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const { clearUser, user } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpenSideMenu(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/login");
  };

  const initials = user?.fullName
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "U";

  return (
    <>
      {/* ── Main Menubar ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-purple-100/60 shadow-[0_2px_20px_rgba(109,40,217,0.06)]">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

          {/* ── LEFT: Hamburger + Logo ── */}
          <div className="flex items-center gap-3">

            {/* Hamburger — mobile only */}
            <button
              className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-purple-50 hover:text-purple-700 transition-all duration-200"
              onClick={() => setOpenSideMenu((o) => !o)}
              aria-label="Toggle sidebar"
            >
              {openSideMenu
                ? <X size={20} strokeWidth={2.2} />
                : <Menu size={20} strokeWidth={2.2} />}
            </button>

            {/* Logo */}
            <div
              className="flex items-center gap-2.5 group cursor-pointer"
              onClick={() => navigate("/dashboard")}
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-md shadow-purple-200 group-hover:shadow-purple-300 group-hover:scale-105 transition-all duration-200">
                <Wallet size={17} className="text-white" />
              </div>
              <span className="text-[15px] font-extrabold text-gray-900 tracking-tight">
                Money<span className="text-purple-600">Manager</span>
              </span>
            </div>
          </div>

          {/* ── RIGHT: Avatar + Dropdown ── */}
          <div className="relative" ref={dropdownRef}>

            {/* Avatar button */}
            <button
              onClick={() => setShowDropdown((o) => !o)}
              className="relative w-10 h-10 rounded-full flex items-center justify-center shadow-md shadow-purple-200 hover:shadow-purple-300 hover:scale-105 transition-all duration-200 ring-2 ring-white overflow-hidden bg-gradient-to-br from-purple-500 to-indigo-600"
              aria-label="User menu"
            >
              {user?.profileImageUrl ? (
                <img
                  src={user.profileImageUrl}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white text-sm font-bold">{initials}</span>
              )}
              {/* Online dot */}
              <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white" />
            </button>

            {/* ── Dropdown Panel ── */}
            <div
              className={`absolute right-0 mt-3 w-60 bg-white rounded-2xl border border-purple-100/80
                shadow-[0_8px_40px_rgba(109,40,217,0.13)] overflow-hidden
                transition-all duration-200 origin-top-right
                ${showDropdown
                  ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                }`}
            >
              {/* ── Identity block ── */}
              <div className="px-4 py-4 bg-gradient-to-br from-purple-50 to-indigo-50">
                <div className="flex items-center gap-3">

                  {/* Mini avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-md shadow-purple-200 overflow-hidden">
                      {user?.profileImageUrl ? (
                        <img
                          src={user.profileImageUrl}
                          alt="avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-white text-sm font-bold">{initials}</span>
                      )}
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white" />
                  </div>

                  {/* Name + email + badge */}
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate leading-tight">
                      {user?.fullName || "User"}
                    </p>
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">
                      {user?.email || "—"}
                    </p>
                    <span className="inline-flex items-center mt-1.5 px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px] font-bold tracking-wide">
                      Free Plan
                    </span>
                  </div>
                </div>
              </div>

              {/* ── Divider ── */}
              <div className="border-t border-purple-100/60" />

              {/* ── Sign out ── */}
              <div className="p-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-left group hover:bg-rose-50 transition-all duration-150"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-100 group-hover:bg-rose-100 flex items-center justify-center flex-shrink-0 transition-colors duration-150">
                    <LogOut size={14} className="text-gray-400 group-hover:text-rose-500 transition-colors duration-150" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 group-hover:text-rose-600 transition-colors duration-150">
                      Sign out
                    </p>
                    <p className="text-[11px] text-gray-400">End your session</p>
                  </div>
                </button>
              </div>

            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Sidebar Overlay ── */}
      {openSideMenu && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          onClick={() => setOpenSideMenu(false)}
        />
      )}

      {/* ── Mobile Sidebar Panel ── */}
      <div
        className={`lg:hidden fixed top-16 left-0 bottom-0 z-40 w-64 bg-white
          border-r border-purple-100 shadow-xl shadow-purple-100/40
          transition-all duration-300 ease-in-out
          ${openSideMenu
            ? "translate-x-0 opacity-100"
            : "-translate-x-full opacity-0"
          }`}
      >
        <Sidebar activeMenu={activeMenu} />
      </div>
    </>
  );
};

export default Menubar;