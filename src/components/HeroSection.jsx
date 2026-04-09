import { useState, useEffect, useRef } from "react";
import {
  ArrowRight, TrendingUp, ShieldCheck, Sparkles,
  IndianRupee, PieChart, Bell, Star, Twitter, Linkedin,
  Instagram, Youtube, ChevronRight, Wallet, BarChart3,
  Target, CheckCircle2, ArrowUpRight, ArrowDownRight,
  WalletCards, Coins,
} from "lucide-react";
import { Link } from "react-router-dom";

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(30px)",
      transition: `opacity 0.7s ${delay}ms ease, transform 0.7s ${delay}ms ease`,
    }}>
      {children}
    </div>
  );
}

function FeatureCard({ icon, title, desc, color, delay }) {
  return (
    <Reveal delay={delay}>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full">
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
        <h3 className="font-bold text-gray-900 mb-2 text-base">{title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
      </div>
    </Reveal>
  );
}

function TestimonialCard({ name, role, text, rating, delay }) {
  return (
    <Reveal delay={delay}>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
        <div className="flex gap-1 mb-4">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
          ))}
        </div>
        <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">"{text}"</p>
        <div className="flex items-center gap-3 pt-3 border-t border-gray-50">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {name.split(" ").map(n => n[0]).join("").slice(0, 2)}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">{name}</p>
            <p className="text-xs text-gray-400">{role}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const features = [
  { icon: <BarChart3 size={22} className="text-purple-600" />, title: "Smart Analytics", desc: "Visualize your spending patterns with beautiful charts and AI-powered insights.", color: "bg-purple-50" },
  { icon: <Target size={22} className="text-emerald-600" />, title: "Goal Tracking", desc: "Set savings goals and watch your progress in real time with smart milestones.", color: "bg-emerald-50" },
  { icon: <Bell size={22} className="text-blue-600" />, title: "Smart Alerts", desc: "Get notified before you overspend. Custom budget alerts that keep you on track.", color: "bg-blue-50" },
  { icon: <ShieldCheck size={22} className="text-orange-600" />, title: "Bank-Grade Security", desc: "256-bit encryption with read-only bank access. Your data stays yours — always.", color: "bg-orange-50" },
  { icon: <IndianRupee size={22} className="text-rose-600" />, title: "UPI & Net Banking", desc: "Connect all major Indian banks and UPI apps in seconds, no manual entry needed.", color: "bg-rose-50" },
  { icon: <PieChart size={22} className="text-indigo-600" />, title: "Tax Reports", desc: "Auto-generate expense summaries and reports ready for your CA or tax filing.", color: "bg-indigo-50" },
];

const testimonials = [
  { name: "Priya Sharma", role: "Software Engineer, Bengaluru", text: "I finally stopped hemorrhaging money every month. Money Manager showed me I was spending ₹8,000/month on subscriptions I'd forgotten about. Game changer.", rating: 5 },
  { name: "Rohan Mehta", role: "Startup Founder, Mumbai", text: "The analytics are seriously impressive. I connected my HDFC and ICICI accounts in under 2 minutes and got a full spending breakdown instantly.", rating: 5 },
  { name: "Ananya Iyer", role: "Freelancer, Chennai", text: "As a freelancer with irregular income, this app helps me plan months ahead. The goal tracking feature kept me motivated to hit my emergency fund target.", rating: 5 },
];

const footerLinks = {
  Product: ["Features", "Pricing", "Security", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Support: ["Help Center", "Community", "Status", "Privacy Policy", "Terms"],
  Integrations: ["SBI", "HDFC", "ICICI", "Axis Bank", "All Banks"],
};

/* ─── Dashboard Preview — matches your real Home.jsx UI ─────────────────── */
function DashboardPreview() {
  const barHeights = [35, 55, 42, 68, 50, 80, 44, 65, 58, 75, 48, 90];
  const months = ["J","F","M","A","M","J","J","A","S","O","N","D"];

  const recentTransactions = [
    { label: "Salary credited",  sub: "HDFC Bank · Today",    amount: "+₹65,000", type: "income"  },
    { label: "Rent payment",     sub: "UPI · Yesterday",       amount: "-₹18,000", type: "expense" },
    { label: "SIP Investment",   sub: "Zerodha · Mar 28",      amount: "+₹10,000", type: "savings" },
    { label: "Groceries",        sub: "Blinkit · Mar 27",      amount: "-₹3,240",  type: "expense" },
  ];

  return (
    /* Browser chrome wrapper */
    <div className="relative bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden">
      {/* Browser bar */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100 bg-gray-50/80">
        <span className="w-3 h-3 rounded-full bg-red-300" />
        <span className="w-3 h-3 rounded-full bg-amber-300" />
        <span className="w-3 h-3 rounded-full bg-emerald-300" />
        <div className="ml-4 flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3 py-1 flex-1 max-w-xs">
          <ShieldCheck size={11} className="text-emerald-500 flex-shrink-0" />
          <span className="text-xs text-gray-400 truncate">app.moneymanager.in/dashboard</span>
        </div>
      </div>

      {/* Dashboard body — mirrors your Home.jsx layout */}
      <div
        className="p-5"
        style={{ background: "linear-gradient(135deg,#f0f4ff 0%,#faf9ff 50%,#f0fdf4 100%)" }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              Good day 👋
            </p>
            <h2 className="text-base font-extrabold text-gray-900 tracking-tight leading-tight">
              Financial Dashboard
            </h2>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1 text-[11px] font-bold text-white px-3 py-1.5 rounded-lg"
              style={{ background: "linear-gradient(135deg,#059669,#047857)", boxShadow: "0 4px 10px rgba(5,150,105,0.3)" }}>
              <ArrowUpRight size={11} /> Income
            </button>
            <button className="flex items-center gap-1 text-[11px] font-bold text-white px-3 py-1.5 rounded-lg"
              style={{ background: "linear-gradient(135deg,#dc2626,#b91c1c)", boxShadow: "0 4px 10px rgba(220,38,38,0.3)" }}>
              <ArrowDownRight size={11} /> Expense
            </button>
          </div>
        </div>

        {/* ── 3 Summary Cards — exact style from your SummaryCard component ── */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            {
              icon: <WalletCards size={16} color="#fff" />,
              label: "TOTAL BALANCE",
              value: "₹2,45,800",
              badge: "41% saved",
              gradient: "linear-gradient(135deg,#4f46e5 0%,#7c3aed 100%)",
              shadow: "0 6px 18px rgba(79,70,229,0.35)",
            },
            {
              icon: <Wallet size={16} color="#fff" />,
              label: "TOTAL INCOME",
              value: "₹85,000",
              badge: null,
              gradient: "linear-gradient(135deg,#059669 0%,#047857 100%)",
              shadow: "0 6px 18px rgba(5,150,105,0.35)",
            },
            {
              icon: <Coins size={16} color="#fff" />,
              label: "TOTAL EXPENSE",
              value: "₹32,450",
              badge: null,
              gradient: "linear-gradient(135deg,#dc2626 0%,#b91c1c 100%)",
              shadow: "0 6px 18px rgba(220,38,38,0.35)",
            },
          ].map((c, i) => (
            <div
              key={i}
              className="relative rounded-2xl p-3.5 overflow-hidden flex flex-col gap-2"
              style={{ background: c.gradient, boxShadow: c.shadow }}
            >
              {/* Decorative orbs */}
              <div className="absolute w-20 h-20 rounded-full top-[-20px] right-[-20px] pointer-events-none"
                style={{ background: "rgba(255,255,255,0.08)" }} />
              <div className="absolute w-12 h-12 rounded-full bottom-2 left-2 pointer-events-none"
                style={{ background: "rgba(255,255,255,0.06)" }} />

              <div className="flex items-start justify-between relative">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.18)" }}>
                  {c.icon}
                </div>
                {c.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}>
                    {c.badge}
                  </span>
                )}
              </div>

              <div className="relative">
                <p className="text-[9px] font-semibold tracking-widest opacity-75 mb-0.5" style={{ color: "#fff" }}>
                  {c.label}
                </p>
                <p className="text-base font-extrabold leading-none tracking-tight" style={{ color: "#fff" }}>
                  {c.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Bottom two widgets side by side ── */}
        <div className="grid grid-cols-2 gap-3">

          {/* Recent Transactions widget */}
          <div className="bg-white rounded-2xl border border-gray-100 p-3.5"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-extrabold text-gray-800">Recent Transactions</span>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full"
                style={{ background: "#6366f118", color: "#6366f1" }}>LIVE</span>
            </div>
            <div className="flex flex-col gap-2">
              {recentTransactions.map((tx, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      background: tx.type === "income" ? "#22c55e"
                        : tx.type === "savings" ? "#7c3aed"
                        : "#e11d48"
                    }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-semibold text-gray-800 truncate leading-tight">
                      {tx.label}
                    </p>
                    <p className="text-[9px] text-gray-400 truncate">{tx.sub}</p>
                  </div>
                  <span className="text-[10px] font-bold flex-shrink-0"
                    style={{ color: tx.type === "expense" ? "#dc2626" : "#059669" }}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Overview / Bar chart widget */}
          <div className="bg-white rounded-2xl border border-gray-100 p-3.5"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-extrabold text-gray-800">Financial Overview</span>
              <div className="flex gap-1">
                {["1W","1M","3M"].map((t, i) => (
                  <span key={i} className="text-[9px] px-1.5 py-0.5 rounded-full font-bold cursor-pointer"
                    style={i === 1
                      ? { background: "#7c3aed", color: "#fff" }
                      : { color: "#9ca3af" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Mini summary bars */}
            <div className="flex flex-col gap-1.5 mb-3">
              {[
                { label: "Income",  pct: 100, color: "#059669", val: "₹85,000" },
                { label: "Expense", pct:  38, color: "#dc2626", val: "₹32,450" },
                { label: "Savings", pct:  62, color: "#7c3aed", val: "₹52,550" },
              ].map((r) => (
                <div key={r.label}>
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-[9px] font-semibold text-gray-500">{r.label}</span>
                    <span className="text-[9px] font-bold" style={{ color: r.color }}>{r.val}</span>
                  </div>
                  <div className="h-1 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${r.pct}%`, background: r.color }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Mini bar chart */}
            <div className="flex items-end gap-0.5 h-10">
              {barHeights.map((h, i) => (
                <div key={i} className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background: i === 11
                      ? "linear-gradient(to top,#7c3aed,#a78bfa)"
                      : i % 4 === 0 ? "#ddd6fe" : "#ede9fe"
                  }} />
              ))}
            </div>
            <div className="flex justify-between mt-1">
              {months.map((m, i) => (
                <span key={i} className="text-[8px] text-gray-300 flex-1 text-center font-medium">{m}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-20 pb-28 px-4">
      <div className="absolute -top-40 -right-40 w-[550px] h-[550px] rounded-full bg-purple-200 opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 rounded-full bg-indigo-200 opacity-25 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-violet-200 opacity-15 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{ backgroundImage: "radial-gradient(circle, #c4b5fd 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="max-w-6xl mx-auto relative">
        {/* Badge */}
        <Reveal className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white border border-purple-100 shadow-sm text-purple-700 text-xs font-semibold px-5 py-2 rounded-full tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            Trusted by 2,00,000+ users across India
            <span className="text-purple-300 mx-1">•</span>
            <Star size={11} className="fill-amber-400 text-amber-400" />
            <span className="text-purple-500">4.9 rated</span>
          </div>
        </Reveal>

        {/* Headline */}
        <Reveal delay={80}>
          <h1 className="text-center text-5xl md:text-7xl font-extrabold leading-[1.08] tracking-tight text-gray-900 mb-6">
            Master Your Money,
            <br />
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-500">
                Build Your Future.
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 400 8" preserveAspectRatio="none">
                <path d="M 0 6 Q 100 0 200 5 Q 300 10 400 4" stroke="#a78bfa" strokeWidth="3" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>
        </Reveal>

        {/* Sub */}
        <Reveal delay={160}>
          <p className="text-center text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
            India's smartest personal finance app. Track expenses, grow savings,
            and reach your goals — all secured with bank-grade encryption.
          </p>
        </Reveal>

        {/* CTAs */}
        <Reveal delay={230}>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
            <Link to="/signup" className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-purple-600 hover:bg-purple-700 text-white px-9 py-4 rounded-2xl font-bold text-base shadow-xl shadow-purple-200 hover:shadow-purple-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
              Start for Free <ArrowRight size={17} />
            </Link>
            <Link to="/about" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-gray-200 hover:border-purple-300 text-gray-700 hover:text-purple-700 px-9 py-4 rounded-2xl font-semibold text-base hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
              Watch Demo
            </Link>
          </div>
        </Reveal>

        {/* Trust badges */}
        <Reveal delay={290}>
          <div className="flex flex-wrap justify-center gap-6 mb-16 text-xs text-gray-400">
            {["No credit card required", "Free forever plan", "Cancel anytime", "SOC 2 compliant"].map((t, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-500" /> {t}
              </span>
            ))}
          </div>
        </Reveal>

        {/* ── Dashboard Preview ── */}
        <Reveal delay={360}>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-400 to-indigo-400 opacity-10 blur-2xl rounded-3xl" />
            <div className="relative">
              <DashboardPreview />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Features ───────────────────────────────────────────────────────────── */
export function FeaturesSection() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">Everything You Need</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">Your complete financial toolkit.</h2>
          <p className="text-gray-500 max-w-xl mx-auto">From daily expense tracking to long-term wealth planning — we've got every rupee covered.</p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => <FeatureCard key={i} {...f} delay={i * 70} />)}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ───────────────────────────────────────────────────────── */
export function TestimonialsSection() {
  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">Real Stories</p>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Loved by thousands.</h2>
          <p className="text-gray-500">Don't take our word for it — here's what our users say.</p>
        </Reveal>
        <Reveal delay={60}>
          <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
            {[{ value: "2L+", label: "Active Users" }, { value: "₹480Cr", label: "Tracked Monthly" }, { value: "4.9★", label: "Average Rating" }].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-purple-600 mb-1">{s.value}</p>
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => <TestimonialCard key={i} {...t} delay={i * 80} />)}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ─────────────────────────────────────────────────────────── */
export function CTABanner() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-600 p-12 md:p-16 text-center text-white shadow-2xl shadow-purple-200">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white opacity-5" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white opacity-5" />
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide">
                <Sparkles size={11} /> No credit card required
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">Start your financial journey today.</h2>
              <p className="text-purple-200 mb-8 max-w-md mx-auto text-lg">Join 2 lakh+ Indians who already track, save, and grow with Money Manager.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/signup" className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 px-8 py-4 rounded-2xl font-bold hover:bg-purple-50 transition-colors shadow-lg">
                  Get Started Free <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition-colors">
                  Talk to Sales
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
export function Footer() {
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
            <p className="text-sm leading-relaxed mb-6 max-w-xs">India's most trusted personal finance platform. Secure, simple, and smart.</p>
            <div className="flex gap-3">
              {[{ icon: <Twitter size={15} />, label: "Twitter" }, { icon: <Linkedin size={15} />, label: "LinkedIn" }, { icon: <Instagram size={15} />, label: "Instagram" }, { icon: <Youtube size={15} />, label: "YouTube" }].map((s, i) => (
                <button key={i} aria-label={s.label} className="w-9 h-9 rounded-xl border border-gray-800 hover:border-purple-500 hover:text-purple-400 flex items-center justify-center transition-all duration-200">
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
                    <Link to={`/${l.toLowerCase().replace(/\s+/g, "-")}`} className="text-sm hover:text-purple-400 transition-colors duration-200 flex items-center gap-1 group">
                      {l}<ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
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
            <input type="email" placeholder="you@email.com"
              className="flex-1 md:w-64 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors" />
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors whitespace-nowrap">Subscribe</button>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-8 border-t border-gray-900 text-xs">
          <p>© {new Date().getFullYear()} Money Manager Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-400">All systems operational</span>
          </div>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <Link key={l} to={`/${l.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-purple-400 transition-colors">{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Default export ─────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTABanner />
      <Footer />
    </div>
  );
}