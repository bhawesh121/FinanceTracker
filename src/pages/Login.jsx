import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import Input from "../components/Input.jsx";
import { validateEmail } from "../util/validation.js";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import { AppContext } from "../context/AppContext.jsx";
import { LoaderCircle, Wallet, ArrowRight, ShieldCheck } from "lucide-react";
import Header from "../components/Header.jsx";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }
    if (!password.trim()) {
      setError("Please enter your password.");
      setIsLoading(false);
      return;
    }
    setError("");

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.LOGIN, { email, password });
      const { token, user } = response.data;
      if (token) {
        localStorage.setItem("token", token);
        setUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      <Header />

      <div className="flex flex-1">

        {/* ── Left panel: branding ── */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-600 to-indigo-700 flex-col justify-between p-12">
          {/* Decorative blobs */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white opacity-5 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-purple-300 opacity-10 blur-2xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-400 opacity-5 blur-3xl pointer-events-none" />

          {/* Logo */}
          <div className="relative flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center shadow-lg">
              <Wallet size={20} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-xl tracking-tight">Money Manager</span>
          </div>

          {/* Center copy */}
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-300 mb-4">Welcome back</p>
            <h2 className="text-4xl font-extrabold text-white leading-snug mb-5">
              Your money,<br />fully in focus.
            </h2>
            <p className="text-purple-200 text-sm leading-relaxed max-w-xs mb-10">
              Track spending, hit savings goals, and gain clarity on every rupee — all in one place.
            </p>

            {/* Mini stat cards */}
            <div className="flex gap-3">
              {[
                { val: "50K+", lbl: "Active Users" },
                { val: "₹2B+", lbl: "Tracked" },
                { val: "4.9★", lbl: "Rating" },
              ].map((s, i) => (
                <div key={i} className="flex-1 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                  <p className="text-white font-extrabold text-lg leading-none mb-1">{s.val}</p>
                  <p className="text-purple-300 text-xs">{s.lbl}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom trust badge */}
          <div className="relative flex items-center gap-2 text-purple-300 text-xs">
            <ShieldCheck size={14} />
            Bank-grade encryption · Your data is never sold
          </div>
        </div>

        {/* ── Right panel: form ── */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16 relative overflow-hidden bg-white">
          {/* Subtle background tint */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={assets.login_bg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover opacity-[0.04]"
            />
          </div>

          <div className="relative w-full max-w-sm">

            {/* Mobile-only logo */}
            <div className="flex lg:hidden items-center justify-center gap-2 mb-8">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-md shadow-purple-200">
                <Wallet size={17} className="text-white" />
              </div>
              <span className="text-gray-900 font-extrabold text-lg tracking-tight">Money Manager</span>
            </div>

            {/* Heading */}
            <div className="mb-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                Sign in
              </div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
                Welcome back
              </h1>
              <p className="text-sm text-gray-500">
                Enter your details to access your dashboard.
              </p>
            </div>

            {/* Form card */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/80 p-8">
              <form onSubmit={handleSubmit} className="space-y-5">

                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  label="Email Address"
                  placeholder="name@example.com"
                  type="text"
                />

                <div>
                  <Input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    label="Password"
                    placeholder="••••••••"
                    type="password"
                  />
                  <div className="flex justify-end mt-1.5">
                    <Link
                      to="/forgot-password"
                      className="text-xs text-purple-600 hover:text-indigo-600 font-semibold transition-colors"
                    >
                      Forgot password?
                    </Link>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 text-red-600 text-xs rounded-xl px-4 py-3">
                    <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  disabled={isLoading}
                  type="submit"
                  className={`
                    w-full flex items-center justify-center gap-2
                    bg-gradient-to-r from-purple-600 to-indigo-500
                    text-white font-bold text-sm rounded-xl px-6 py-3.5
                    shadow-md shadow-purple-200
                    transition-all duration-200
                    hover:shadow-lg hover:shadow-purple-300 hover:-translate-y-px
                    ${isLoading ? "opacity-60 cursor-not-allowed" : ""}
                  `}
                >
                  {isLoading ? (
                    <>
                      <LoaderCircle className="animate-spin w-4 h-4" />
                      Signing in…
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Sign up link */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-bold text-purple-600 hover:text-indigo-600 transition-colors"
              >
                Create one free
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;