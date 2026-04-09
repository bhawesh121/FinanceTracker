import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  CheckCircle,
  ArrowRight,
  Twitter,
  Linkedin,
  Instagram,
  ChevronDown,
  Wallet,
  Youtube,
  ChevronRight,
} from "lucide-react";

/* ── Reveal on scroll ── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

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

/* ── DATA ── */
const contactCards = [
  {
    icon: <Mail size={22} />,
    title: "Email Us",
    detail: "support@moneymanager.in",
    sub: "We reply within 24 hours",
    color: "bg-purple-50 text-purple-600",
    hoverBorder: "hover:border-purple-200",
  },
  {
    icon: <Phone size={22} />,
    title: "Call Us",
    detail: "+91 98765 43210",
    sub: "Mon – Sat, 9 AM to 6 PM IST",
    color: "bg-emerald-50 text-emerald-600",
    hoverBorder: "hover:border-emerald-200",
  },
  {
    icon: <MessageCircle size={22} />,
    title: "Live Chat",
    detail: "Chat with our team",
    sub: "Usually responds in minutes",
    color: "bg-blue-50 text-blue-600",
    hoverBorder: "hover:border-blue-200",
  },
  {
    icon: <MapPin size={22} />,
    title: "Office",
    detail: "Sector 17, Chandigarh",
    sub: "Punjab, India — 160017",
    color: "bg-orange-50 text-orange-600",
    hoverBorder: "hover:border-orange-200",
  },
];

const faqs = [
  {
    q: "Is Money Manager free to use?",
    a: "Yes! Our core features are completely free. We offer a Pro plan with advanced analytics and forecasting for power users.",
  },
  {
    q: "How secure is my financial data?",
    a: "We use bank-grade 256-bit encryption. Your data is never sold or shared. All bank connections are read-only.",
  },
  {
    q: "Which banks do you support?",
    a: "We support all major Indian banks including SBI, HDFC, ICICI, Axis, Kotak, and 50+ others via UPI and net banking.",
  },
  {
    q: "Can I export my data?",
    a: "Absolutely. You can export your full transaction history and reports as CSV or PDF anytime from your dashboard.",
  },
  {
    q: "How do I delete my account?",
    a: "You can delete your account and all associated data instantly from Settings → Account → Delete Account.",
  },
];

const topics = [
  "General Inquiry",
  "Technical Support",
  "Billing & Payments",
  "Feature Request",
  "Partnership",
  "Press & Media",
];

const footerLinks = {
  Product: ["Features", "Pricing", "Security", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Support: ["Help Center", "Community", "Status", "Privacy Policy", "Terms"],
  Integrations: ["SBI", "HDFC", "ICICI", "Axis Bank", "All Banks"],
};

/* ── FAQ Item ── */
function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={index * 60}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left bg-gray-50 hover:bg-purple-50 border border-gray-100 hover:border-purple-200 rounded-2xl p-6 transition-all duration-200 group"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
            {q}
          </span>
          <ChevronDown
            size={18}
            className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-purple-500" : ""}`}
          />
        </div>
        {open && (
          <p className="mt-3 text-sm text-gray-500 leading-relaxed border-t border-gray-200 pt-3">
            {a}
          </p>
        )}
      </button>
    </Reveal>
  );
}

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

/* ── MAIN ── */
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 pt-20 pb-20 px-4">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-purple-200 opacity-20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-200 opacity-20 blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            We're Here to Help
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 mb-6">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-500">
              touch
            </span>{" "}
            with us.
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            Have a question, feedback, or just want to say hello? Our team is
            ready and happy to help you out.
          </p>
        </div>
      </section>

      {/* ── CONTACT CARDS ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5">
          {contactCards.map((c, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className={`bg-white rounded-2xl border border-gray-100 p-6 shadow-sm ${c.hoverBorder} hover:shadow-md hover:-translate-y-1 transition-all duration-300`}>
                <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center mb-4`}>
                  {c.icon}
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{c.title}</p>
                <p className="font-semibold text-gray-900 text-sm mb-1">{c.detail}</p>
                <p className="text-xs text-gray-400">{c.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FORM + SIDEBAR ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 items-start">

          {/* Left sidebar */}
          <Reveal className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">Contact Form</p>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-3 leading-tight">
                  Send us a<br />message.
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Fill in the form and we'll get back to you within one business day.
                  No robots — a real human will read your message.
                </p>
              </div>

              {/* Response time card */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <Clock size={16} className="text-purple-500" />
                  <span className="text-sm font-semibold text-gray-700">Typical Response Times</span>
                </div>
                {[
                  { label: "General Inquiry", time: "< 24 hrs" },
                  { label: "Technical Support", time: "< 4 hrs" },
                  { label: "Billing Issues", time: "< 2 hrs" },
                ].map((r, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="text-xs text-gray-500">{r.label}</span>
                    <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">{r.time}</span>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Find us on</p>
                <div className="flex gap-3">
                  {[
                    { icon: <Twitter size={16} />, label: "Twitter", color: "hover:bg-sky-50 hover:border-sky-200 hover:text-sky-600" },
                    { icon: <Linkedin size={16} />, label: "LinkedIn", color: "hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600" },
                    { icon: <Instagram size={16} />, label: "Instagram", color: "hover:bg-pink-50 hover:border-pink-200 hover:text-pink-600" },
                  ].map((s, i) => (
                    <button
                      key={i}
                      className={`flex items-center gap-2 border border-gray-200 text-gray-500 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 ${s.color}`}
                    >
                      {s.icon} {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={100} className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-500 text-sm mb-6 max-w-xs">
                    Thanks for reaching out. We'll get back to you at{" "}
                    <span className="font-semibold text-gray-700">{form.email}</span> soon.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", topic: "", message: "" }); }}
                    className="text-purple-600 text-sm font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Arjun Kapoor"
                        required
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      />
                    </div>
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="arjun@email.com"
                        required
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  {/* Topic */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Topic</label>
                    <select
                      name="topic"
                      value={form.topic}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition bg-white appearance-none"
                    >
                      <option value="">Select a topic…</option>
                      {topics.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you…"
                      required
                      rows={5}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-bold py-3.5 rounded-xl transition-colors duration-200 text-sm"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <> <Send size={15} /> Send Message </>
                    )}
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    By submitting, you agree to our{" "}
                    <Link to="/privacy" className="text-purple-500 hover:underline">Privacy Policy</Link>.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-3">FAQ</p>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Frequently asked questions.</h2>
            <p className="text-gray-500">Can't find what you're looking for? Just reach out to us directly.</p>
          </Reveal>
          <div className="space-y-3">
            {faqs.map((f, i) => <FaqItem key={i} q={f.q} a={f.a} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-600 p-12 text-center text-white shadow-2xl">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white opacity-5" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white opacity-5" />
              <h2 className="text-3xl md:text-4xl font-extrabold mb-3 leading-tight">
                Still have questions?
              </h2>
              <p className="text-purple-200 mb-8 max-w-md mx-auto">
                Explore our full help center or jump right into the app — we're always one message away.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 bg-white text-purple-700 px-7 py-3.5 rounded-xl font-bold hover:bg-purple-50 transition-colors"
                >
                  Get Started Free <ArrowRight size={16} />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 border border-white/40 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Learn About Us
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