import { assets } from "../assets/assets.js";

const ProductShowcase = () => {
  return (
    <section className="relative pb-24 md:pb-36 overflow-hidden">

      {/* ── Background glow blobs ── */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-purple-200 opacity-20 blur-3xl" />
        <div className="absolute -left-24 top-0 w-72 h-72 rounded-full bg-indigo-200 opacity-15 blur-3xl" />
        <div className="absolute -right-24 bottom-0 w-72 h-72 rounded-full bg-pink-200 opacity-15 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 sm:px-12 md:px-20 lg:px-28">

        {/* ── Label ── */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-600 text-xs font-semibold px-4 py-1.5 rounded-full tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
            Live Dashboard Preview
          </div>
        </div>

        {/* ── Outer decorative frame ── */}
        <div className="relative group">

          {/* Gradient border ring */}
          <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-purple-400 via-indigo-400 to-pink-400 opacity-30 blur-sm transition-opacity duration-500 group-hover:opacity-50" />

          {/* Browser chrome bar */}
          <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-2xl shadow-purple-100/60 bg-white">

            {/* Fake browser toolbar */}
            <div className="flex items-center gap-3 bg-gray-50 border-b border-gray-200 px-5 py-3">
              {/* Traffic lights */}
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              {/* Fake URL bar */}
              <div className="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-1.5 max-w-sm mx-auto">
                <span className="w-3 h-3 flex-shrink-0 text-emerald-500">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <span className="text-xs text-gray-400 font-medium truncate">app.moneymanager.in/dashboard</span>
              </div>
            </div>

            {/* The actual screenshot */}
            <img
              src={assets.landing}
              className="w-full h-auto object-cover block transition-transform duration-700 group-hover:scale-[1.01]"
              alt="Money Manager App Dashboard"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://placehold.co/1200x600/F5F3FF/7C3AED?text=Dashboard+Preview";
              }}
            />
          </div>
        </div>

        {/* ── Caption strip ── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          {[
            { dot: "bg-purple-500", text: "Real-time expense tracking" },
            { dot: "bg-emerald-500", text: "Smart savings insights" },
            { dot: "bg-rose-500",   text: "Beautiful visual reports" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.dot}`} />
              {item.text}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductShowcase;