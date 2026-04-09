import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";

import {
  TrendingUp,
  ShieldCheck,
  Bell,
  PieChart,
  RefreshCw,
  Target,
  ArrowRight,
  Users,
  Star,
  BarChart2,
  Wallet,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  ChevronRight,
} from "lucide-react";

/* ── tiny hook: fires when element enters viewport ── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── Reveal wrapper ── */
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ${delay}ms ease, transform 0.65s ${delay}ms ease`,
      }}
    >
      {children}
    </div>
  );
}

/* ────────────────────────────────────────────────
   DATA
──────────────────────────────────────────────── */
const stats = [
  { value: "50K+", label: "Active Users", icon: <Users size={18} /> },
  { value: "₹2B+", label: "Money Tracked", icon: <TrendingUp size={18} /> },
  { value: "4.9★", label: "Avg Rating", icon: <Star size={18} /> },
  { value: "2022", label: "Founded", icon: <BarChart2 size={18} /> },
];

const features = [
  {
    icon: <PieChart size={22} />,
    title: "Visual Analytics",
    desc: "Turn raw numbers into clear charts. Understand where every rupee goes at a glance.",
  },
  {
    icon: <Target size={22} />,
    title: "Budget Goals",
    desc: "Set category-wise monthly limits and get alerts before you overspend.",
  },
  {
    icon: <RefreshCw size={22} />,
    title: "Recurring Expenses",
    desc: "Auto-track EMIs, subscriptions, and bills. Never miss a repeat charge.",
  },
  {
    icon: <ShieldCheck size={22} />,
    title: "Bank-Grade Security",
    desc: "End-to-end encryption and read-only bank connections keep your data safe.",
  },
  {
    icon: <Bell size={22} />,
    title: "Smart Alerts",
    desc: "Instant notifications for unusual spends, upcoming bills, and goal milestones.",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Savings Forecasting",
    desc: "AI-powered projections show what your savings look like 6 or 12 months out.",
  },
];

const values = [
  {
    num: "01",
    title: "Radical Simplicity",
    desc: "We remove every unnecessary step. If it takes more than 3 taps, we redesign it.",
  },
  {
    num: "02",
    title: "Privacy First",
    desc: "Your data is yours. We never sell it, never mine it for ads, never share it.",
  },
  {
    num: "03",
    title: "Honest Design",
    desc: "No dark patterns. No hidden fees. No confusing pricing tiers.",
  },
  {
    num: "04",
    title: "Built for India",
    desc: "UPI, EMIs, mutual funds — we're designed for how Indians actually manage money.",
  },
];

const team = [
  { initials: "AK", name: "Arjun Kapoor", role: "Founder & CEO", bio: "Ex-Zerodha. 10 yrs in fintech.", color: "bg-purple-100 text-purple-700" },
  { initials: "PS", name: "Priya Sharma", role: "Head of Design", bio: "Ex-CRED. Obsessed with clarity.", color: "bg-emerald-100 text-emerald-700" },
  { initials: "RV", name: "Rahul Verma", role: "Lead Engineer", bio: "Ex-Google. Loves clean code.", color: "bg-blue-100 text-blue-700" },
  { initials: "MJ", name: "Meera Joshi", role: "Growth & Marketing", bio: "Ex-Paytm. Numbers person.", color: "bg-orange-100 text-orange-700" },
];

const footerLinks = {
  Product: ["Features", "Pricing", "Security", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Support: ["Help Center", "Community", "Status", "Privacy Policy", "Terms"],
  Integrations: ["SBI", "HDFC", "ICICI", "Axis Bank", "All Banks"],
};

/* ── Footer ── */
function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-14">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
                <Wallet size={18} className="text-white" />
              </div>
              <span className="text-white font-extrabold text-lg tracking-tight">Money Manager</span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              India's most trusted personal finance platform. Secure, simple, and smart.
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Twitter size={15} />, label: "Twitter" },
                { icon: <Linkedin size={15} />, label: "LinkedIn" },
                { icon: <Instagram size={15} />, label: "Instagram" },
                { icon: <Youtube size={15} />, label: "YouTube" },
              ].map((s, i) => (
                <button
                  key={i}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl border border-gray-800 hover:border-purple-500 hover:text-purple-400 flex items-center justify-center transition-all duration-200"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-white text-xs font-bold uppercase tracking-widest mb-4">{heading}</p>
              <ul className="space-y-3">
                {links.map((l) => (
                  <li key={l}>
                    <Link
                      to={`/${l.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm hover:text-purple-400 transition-colors duration-200 flex items-center gap-1 group"
                    >
                      {l}
                      <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border border-gray-800 rounded-2xl p-6 mb-12 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <p className="text-white font-bold mb-1">Get financial tips in your inbox</p>
            <p className="text-sm">Weekly insights to help you save smarter. No spam, ever.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="you@email.com"
              className="flex-1 md:w-64 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8 border-t border-gray-900 text-xs">
          <p>© {new Date().getFullYear()} Money Manager Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-400">All systems operational</span>
          </div>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <Link
                key={l}
                to={`/${l.toLowerCase().replace(/\s+/g, "-")}`}
                className="hover:text-purple-400 transition-colors"
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────
   MAIN COMPONENT
──────────────────────────────────────────────── */
export default function About() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-20 pb-24 px-4">
        {/* decorative blobs */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-purple-200 opacity-20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-200 opacity-20 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative">
          {/* pill badge */}
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            Our Story
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
            Finance made{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-500">
              simple,
            </span>
            <br />
            life made richer.
          </h1>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            Money Manager was built on one belief — understanding your finances
            shouldn't need a finance degree. We make it intuitive, visual, and
            genuinely useful.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col items-center gap-1 hover:shadow-md transition-shadow"
              >
                <span className="text-purple-500 mb-1">{s.icon}</span>
                <span className="text-2xl font-extrabold text-gray-900">{s.value}</span>
                <span className="text-xs text-gray-400 font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">Our Mission</p>
            <h2 className="text-4xl font-extrabold leading-tight text-gray-900 mb-5">
              Financial clarity<br />for every Indian.
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              We believe every person deserves a clear, honest view of their money —
              where it goes, where it grows, and where it can take them. Money Manager
              strips away complexity so you can focus on what actually matters.
            </p>
            <p className="text-gray-500 leading-relaxed">
              From students tracking their first budget to families planning their
              children's futures, we build tools that adapt to your life — not the
              other way around.
            </p>
          </Reveal>

          {/* Mini budget card visual */}
          <Reveal delay={100}>
            <div className="bg-gray-50 rounded-3xl border border-gray-100 p-8 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">August Breakdown</p>
              {[
                { label: "Housing", pct: 35, amt: "₹23,800", color: "bg-purple-500" },
                { label: "Savings", pct: 25, amt: "₹17,000", color: "bg-emerald-400" },
                { label: "Food", pct: 22, amt: "₹14,960", color: "bg-blue-400" },
                { label: "Other", pct: 18, amt: "₹12,240", color: "bg-orange-400" },
              ].map((row, i) => (
                <div key={i} className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{row.label}</span>
                    <span className="text-gray-500">{row.amt} · {row.pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
              <div className="mt-6 pt-5 border-t border-gray-200 flex justify-between items-center">
                <span className="text-sm text-gray-400">Total tracked</span>
                <span className="text-xl font-extrabold text-gray-900">₹68,000</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">What We Offer</p>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Everything you need,<br />nothing you don't.
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Powerful tools built with simplicity at the core.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="group bg-white rounded-2xl border border-gray-100 p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-5 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">Our Values</p>
            <h2 className="text-4xl font-extrabold text-gray-900">
              What we stand for.
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="flex gap-6 bg-gray-50 rounded-2xl border border-gray-100 p-7 hover:border-purple-200 transition-colors">
                  <span className="text-5xl font-extrabold text-purple-100 leading-none select-none">{v.num}</span>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-1">{v.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">The Team</p>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">People behind the product.</h2>
            <p className="text-gray-500">Small team, big ambition.</p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="bg-white rounded-2xl border border-gray-100 p-7 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-16 h-16 rounded-2xl ${m.color} flex items-center justify-center text-xl font-extrabold mx-auto mb-4`}>
                    {m.initials}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-0.5">{m.name}</h4>
                  <p className="text-xs font-semibold text-purple-600 uppercase tracking-wide mb-2">{m.role}</p>
                  <p className="text-xs text-gray-400">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-600 p-12 text-center text-white shadow-2xl">
              {/* Decorative circles */}
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white opacity-5" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white opacity-5" />

              <p className="text-xs font-bold uppercase tracking-widest text-purple-200 mb-4">Start Today</p>
              <h2 className="text-4xl font-extrabold mb-4 leading-tight">
                Take control of your<br />money, for good.
              </h2>
              <p className="text-purple-200 mb-8 max-w-xl mx-auto">
                Join 50,000+ Indians who already track, plan, and grow with Money Manager.
                Free forever. No credit card needed.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 px-7 py-3.5 rounded-xl font-bold hover:bg-purple-50 transition-colors"
                >
                  Get Started Free <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-transparent border border-white/40 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <Footer />
    </div>
  );
}