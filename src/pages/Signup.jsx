import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets.js";
import Input from "../components/Input.jsx";
import { validateEmail } from "../util/validation.js";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import { LoaderCircle, Wallet, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import ProfilePhotoSelector from "../components/ProfilePhotoSelector.jsx";
import uploadProfileImage from "../util/uploadProfileImage.js";
import Header from "../components/Header.jsx";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let profileImageUrl = "";
    setIsLoading(true);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      setIsLoading(false);
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      setIsLoading(false);
      return;
    }
    if (!password.trim()) {
      setError("Please enter a password.");
      setIsLoading(false);
      return;
    }
    setError("");

    try {
      if (profilePhoto) {
        const imageUrl = await uploadProfileImage(profilePhoto);
        profileImageUrl = imageUrl || "";
      }
      const response = await axiosConfig.post(API_ENDPOINTS.REGISTER, {
        fullName,
        email,
        password,
        profileImageUrl,
      });
      if (response.status === 201) {
        toast.success("Account created successfully!");
        navigate("/login");
      }
    } catch (err) {
      console.error("Something went wrong", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
      <Header />

      <div className="flex flex-1">

        {/* ── Left panel: form ── */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-14 relative overflow-hidden bg-white">
          {/* Faint bg tint */}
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
            <div className="mb-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 tracking-wide uppercase">
                <Sparkles size={11} />
                Free forever
              </div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
                Create your account
              </h1>
              <p className="text-sm text-gray-500">
                Start tracking your money in under a minute.
              </p>
            </div>

            {/* Form card */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/80 p-8">
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Profile photo */}
                <div className="flex flex-col items-center gap-2 pb-2">
                  <ProfilePhotoSelector image={profilePhoto} setImage={setProfilePhoto} />
                  <p className="text-xs text-gray-400">Upload a profile photo (optional)</p>
                </div>

                {/* Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <Input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      label="Full Name"
                      placeholder="John Doe"
                      type="text"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      label="Email Address"
                      placeholder="name@example.com"
                      type="text"
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      label="Password"
                      placeholder="••••••••"
                      type="password"
                    />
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
                      Creating account…
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Login link */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-purple-600 hover:text-indigo-600 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* ── Right panel: branding ── */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-600 to-indigo-700 flex-col justify-between p-12">
          {/* Decorative blobs */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white opacity-5 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-purple-300 opacity-10 blur-2xl pointer-events-none" />

          {/* Logo */}
          <div className="relative flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center shadow-lg">
              <Wallet size={20} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-xl tracking-tight">Money Manager</span>
          </div>

          {/* Center copy */}
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-300 mb-4">Join 50,000+ users</p>
            <h2 className="text-4xl font-extrabold text-white leading-snug mb-5">
              Take control of<br />your finances today.
            </h2>
            <p className="text-purple-200 text-sm leading-relaxed max-w-xs mb-10">
              Set budgets, track expenses, and forecast savings — all with a clear, beautiful dashboard built for India.
            </p>

            {/* Feature checklist */}
            <ul className="space-y-3">
              {[
                "Visual spending analytics",
                "Smart budget alerts",
                "Recurring expense tracking",
                "AI-powered savings forecast",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-white/90">
                  <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom trust badge */}
          <div className="relative flex items-center gap-2 text-purple-300 text-xs">
            <ShieldCheck size={14} />
            Bank-grade encryption · Your data is never sold
          </div>
        </div>

      </div>
    </div>
  );
};

export default Signup;